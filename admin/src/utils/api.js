import request from '@/utils/request';

export const api = {
  auth: {
    login: (data) => request.post('/admin/login', data),
    logout: () => request.post('/admin/logout')
  },
  shop: {
    getInfo: () => request.get('/shop/info'),
    updateInfo: (data) => request.put('/shop/info', data)
  },
  product: {
    getList: (params) => request.get('/products/list', { params }),
    getDetail: (id) => request.get(`/products/${id}`),
    create: (data) => request.post('/products', data),
    update: (id, data) => request.put(`/products/${id}`, data),
    delete: (id) => request.delete(`/products/${id}`)
  },
  upload: {
    image: (file) => {
      const formData = new FormData();
      formData.append('file', file);
      return request.post('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
    }
  }
};

export default api;
