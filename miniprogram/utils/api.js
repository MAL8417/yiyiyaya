const request = require('./request.js');

const api = {
  shop: {
    getInfo: () => request.get('/shop/info')
  },
  category: {
    getList: (type) => request.get('/categories', { type })
  },
  product: {
    getRecommended: () => request.get('/products/recommended'),
    getList: (params) => request.get('/products/list', params),
    getDetail: (id) => request.get(`/products/${id}`)
  }
};

module.exports = api;
