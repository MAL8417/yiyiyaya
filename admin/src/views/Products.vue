<template>
  <div class="products-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>商品管理</span>
          <el-button type="primary" @click="openAddModal">
            <el-icon><Plus /></el-icon>
            新增商品
          </el-button>
        </div>
      </template>

      <div class="toolbar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索商品名称"
          style="width: 200px"
          clearable
          @clear="loadProducts"
          @keyup.enter="loadProducts"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-select v-model="filterStatus" placeholder="全部状态" style="width: 120px" clearable @change="loadProducts">
          <el-option label="上架" :value="1" />
          <el-option label="下架" :value="0" />
        </el-select>
        <el-button @click="loadProducts">查询</el-button>
      </div>

      <el-table :data="products" v-loading="loading" style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="商品图片" width="100">
          <template #default="{ row }">
            <el-image
              v-if="row.main_image"
              :src="row.main_image"
              :preview-src-list="[row.main_image]"
              fit="cover"
              style="width: 60px; height: 60px; border-radius: 4px"
            />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" min-width="150" />
        <el-table-column prop="specs" label="规格" width="120" />
        <el-table-column prop="price" label="价格" width="80">
          <template #default="{ row }">
            ￥{{ row.price }}
          </template>
        </el-table-column>
        <el-table-column label="分类" width="120">
          <template #default="{ row }">
            {{ getCategoryName(row) }}
          </template>
        </el-table-column>
        <el-table-column label="推荐" width="80">
          <template #default="{ row }">
            <el-tag :type="row.is_recommended ? 'warning' : 'info'" size="small">
              {{ row.is_recommended ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" size="small">
              {{ row.status ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort_order" label="排序" width="80" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="openEditModal(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadProducts"
          @current-change="loadProducts"
        />
      </div>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑商品' : '新增商品'"
      width="800px"
      @close="resetForm"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="form.name" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="核心规格" prop="specs">
          <el-input v-model="form.specs" maxlength="100" placeholder="例如：100-140码/粉蓝" />
        </el-form-item>
        <el-form-item label="零售价" prop="price">
          <el-input-number v-model="form.price" :min="0" :precision="2" :step="0.01" />
        </el-form-item>
        <el-form-item label="商品详情" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="年龄段" prop="category_age">
          <el-select v-model="form.category_age" placeholder="请选择">
            <el-option label="婴儿" value="baby" />
            <el-option label="小童" value="small" />
            <el-option label="大童" value="big" />
          </el-select>
        </el-form-item>
        <el-form-item label="品类" prop="category_type">
          <el-select v-model="form.category_type" placeholder="请选择">
            <el-option label="上衣" value="top" />
            <el-option label="裤子" value="pants" />
            <el-option label="套装" value="suit" />
            <el-option label="配饰" value="accessory" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品图片" prop="images">
          <el-upload
            v-model:file-list="imageList"
            :action="uploadUrl"
            :headers="uploadHeaders"
            list-type="picture-card"
            :on-success="handleImageSuccess"
            :on-remove="handleImageRemove"
            :limit="9"
          >
            <el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="推荐到首页">
          <el-switch v-model="form.is_recommended" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item label="商品状态">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" active-text="上架" inactive-text="下架" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort_order" :min="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import api from '@/utils/api';

const loading = ref(false);
const submitting = ref(false);
const dialogVisible = ref(false);
const isEdit = ref(false);
const formRef = ref(null);
const searchKeyword = ref('');
const filterStatus = ref('');
const currentPage = ref(1);
const pageSize = ref(20);
const total = ref(0);
const products = ref([]);
const imageList = ref([]);

const form = reactive({
  id: null,
  name: '',
  specs: '',
  price: 0,
  description: '',
  category_age: '',
  category_type: '',
  images: [],
  is_recommended: 0,
  status: 1,
  sort_order: 0
});

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入零售价', trigger: 'blur' }]
};

const uploadUrl = computed(() => '/api/upload/image');
const uploadHeaders = computed(() => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`
}));

const loadProducts = async () => {
  loading.value = true;
  try {
    const params = {
      page: currentPage.value,
      page_size: pageSize.value
    };
    if (searchKeyword.value) {
      params.keyword = searchKeyword.value;
    }
    if (filterStatus.value !== '') {
      params.status = filterStatus.value;
    }
    const res = await api.product.getList(params);
    if (res.success) {
      products.value = res.data.list;
      total.value = res.data.total;
    }
  } catch (error) {
    console.error('加载商品列表失败', error);
  } finally {
    loading.value = false;
  }
};

const getCategoryName = (row) => {
  const ageMap = { baby: '婴儿', small: '小童', big: '大童' };
  const typeMap = { top: '上衣', pants: '裤子', suit: '套装', accessory: '配饰' };
  return `${ageMap[row.category_age] || ''} / ${typeMap[row.category_type] || ''}`;
};

const openAddModal = () => {
  isEdit.value = false;
  dialogVisible.value = true;
};

const openEditModal = (row) => {
  isEdit.value = true;
  Object.assign(form, {
    id: row.id,
    name: row.name,
    specs: row.specs,
    price: row.price,
    description: row.description,
    category_age: row.category_age,
    category_type: row.category_type,
    images: row.images || [],
    is_recommended: row.is_recommended,
    status: row.status,
    sort_order: row.sort_order
  });
  imageList.value = (row.images || []).map((img, index) => ({
    name: `image_${index}`,
    url: img.image_url,
    uid: Date.now() + index
  }));
  dialogVisible.value = true;
};

const handleImageSuccess = (response) => {
  if (response.success) {
    form.images.push({
      image_url: response.data.url,
      sort_order: form.images.length + 1
    });
  }
};

const handleImageRemove = (file) => {
  const index = imageList.value.findIndex(item => item.uid === file.uid);
  if (index > -1) {
    form.images.splice(index, 1);
  }
};

const handleSubmit = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true;
      try {
        const data = { ...form };
        if (isEdit.value) {
          await api.product.update(data.id, data);
          ElMessage.success('更新成功');
        } else {
          await api.product.create(data);
          ElMessage.success('创建成功');
        }
        dialogVisible.value = false;
        loadProducts();
      } catch (error) {
        console.error('提交失败', error);
      } finally {
        submitting.value = false;
      }
    }
  });
};

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该商品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    await api.product.delete(row.id);
    ElMessage.success('删除成功');
    loadProducts();
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败', error);
    }
  }
};

const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields();
  }
  Object.assign(form, {
    id: null,
    name: '',
    specs: '',
    price: 0,
    description: '',
    category_age: '',
    category_type: '',
    images: [],
    is_recommended: 0,
    status: 1,
    sort_order: 0
  });
  imageList.value = [];
};

loadProducts();
</script>

<style scoped>
.products-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
