<template>
  <div class="settings-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>店铺设置</span>
        </div>
      </template>

      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" v-loading="loading">
        <el-form-item label="店铺名称">
          <el-input v-model="form.name" placeholder="XX童装店" disabled />
        </el-form-item>
        
        <el-form-item label="店铺简介" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入店铺简介"
          />
        </el-form-item>

        <el-form-item label="店铺地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入店铺地址" />
        </el-form-item>

        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>

        <el-form-item label="营业时间" prop="business_hours">
          <el-input v-model="form.business_hours" placeholder="例如：09:00-21:00" />
        </el-form-item>

        <el-form-item label="店铺Logo" prop="logo_url">
          <el-upload
            class="logo-uploader"
            :action="uploadUrl"
            :headers="uploadHeaders"
            :show-file-list="false"
            :on-success="handleLogoSuccess"
            :before-upload="beforeUpload"
          >
            <img v-if="form.logo_url" :src="form.logo_url" class="logo-image" />
            <el-icon v-else class="logo-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>

        <el-form-item label="微信二维码" prop="wechat_qr_url">
          <el-upload
            class="qr-uploader"
            :action="uploadUrl"
            :headers="uploadHeaders"
            :show-file-list="false"
            :on-success="handleQrSuccess"
            :before-upload="beforeUpload"
          >
            <img v-if="form.wechat_qr_url" :src="form.wechat_qr_url" class="qr-image" />
            <el-icon v-else class="qr-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>

        <el-form-item label="分享封面" prop="share_cover_url">
          <el-upload
            class="cover-uploader"
            :action="uploadUrl"
            :headers="uploadHeaders"
            :show-file-list="false"
            :on-success="handleCoverSuccess"
            :before-upload="beforeUpload"
          >
            <img v-if="form.share_cover_url" :src="form.share_cover_url" class="cover-image" />
            <el-icon v-else class="cover-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import api from '@/utils/api';

const loading = ref(false);
const submitting = ref(false);
const formRef = ref(null);

const form = reactive({
  name: 'XX童装店',
  description: '',
  address: '',
  phone: '',
  business_hours: '',
  logo_url: '',
  wechat_qr_url: '',
  share_cover_url: ''
});

const rules = {
  description: [{ required: true, message: '请输入店铺简介', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ]
};

const uploadUrl = computed(() => '/api/upload/image');
const uploadHeaders = computed(() => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`
}));

const loadShopInfo = async () => {
  loading.value = true;
  try {
    const res = await api.shop.getInfo();
    if (res.success) {
      Object.assign(form, res.data);
    }
  } catch (error) {
    console.error('加载店铺信息失败', error);
  } finally {
    loading.value = false;
  }
};

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/');
  const isLt2M = file.size / 1024 / 1024 < 2;
  
  if (!isImage) {
    ElMessage.error('只能上传图片文件!');
    return false;
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!');
    return false;
  }
  return true;
};

const handleLogoSuccess = (response) => {
  if (response.success) {
    form.logo_url = response.data.url;
    ElMessage.success('Logo上传成功');
  }
};

const handleQrSuccess = (response) => {
  if (response.success) {
    form.wechat_qr_url = response.data.url;
    ElMessage.success('二维码上传成功');
  }
};

const handleCoverSuccess = (response) => {
  if (response.success) {
    form.share_cover_url = response.data.url;
    ElMessage.success('封面上传成功');
  }
};

const handleSubmit = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true;
      try {
        await api.shop.updateInfo(form);
        ElMessage.success('保存成功');
      } catch (error) {
        console.error('保存失败', error);
      } finally {
        submitting.value = false;
      }
    }
  });
};

onMounted(() => {
  loadShopInfo();
});
</script>

<style scoped>
.settings-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-uploader,
.qr-uploader,
.cover-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}

.logo-uploader:hover,
.qr-uploader:hover,
.cover-uploader:hover {
  border-color: #409EFF;
}

.logo-uploader {
  width: 100px;
  height: 100px;
}

.qr-uploader,
.cover-uploader {
  width: 200px;
  height: 200px;
}

.logo-uploader-icon,
.qr-uploader-icon,
.cover-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.qr-image,
.cover-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
</style>
