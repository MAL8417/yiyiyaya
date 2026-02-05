const api = require('../../utils/api.js');

Page({
  data: {
    ageCategories: [],
    typeCategories: [],
    selectedAge: '',
    selectedType: '',
    products: [],
    page: 1,
    pageSize: 20,
    loading: false,
    noMore: false
  },

  onLoad() {
    this.loadCategories();
    this.loadProducts();
  },

  onReachBottom() {
    if (!this.data.loading && !this.data.noMore) {
      this.loadProducts();
    }
  },

  onPullDownRefresh() {
    this.setData({
      page: 1,
      products: [],
      noMore: false
    });
    this.loadProducts();
    wx.stopPullDownRefresh();
  },

  async loadCategories() {
    try {
      const res = await api.category.getList();
      if (res.success) {
        this.setData({
          ageCategories: res.data.age_categories,
          typeCategories: res.data.type_categories
        });
      }
    } catch (error) {
      console.error('加载分类失败', error);
    }
  },

  async loadProducts() {
    if (this.data.loading || this.data.noMore) return;

    this.setData({
      loading: true
    });

    try {
      const params = {
        page: this.data.page,
        page_size: this.data.pageSize
      };

      if (this.data.selectedAge) {
        params.category_age = this.data.selectedAge;
      }

      if (this.data.selectedType) {
        params.category_type = this.data.selectedType;
      }

      const res = await api.product.getList(params);
      if (res.success) {
        const newProducts = this.data.page === 1 ? res.data.list : [...this.data.products, ...res.data.list];
        this.setData({
          products: newProducts,
          noMore: newProducts.length >= res.data.total
        });
      }
    } catch (error) {
      console.error('加载商品列表失败', error);
    } finally {
      this.setData({
        loading: false
      });
    }
  },

  selectAge(e) {
    const code = e.currentTarget.dataset.code;
    if (code === this.data.selectedAge) return;

    this.setData({
      selectedAge: code,
      page: 1,
      products: [],
      noMore: false
    });
    this.loadProducts();
  },

  selectType(e) {
    const code = e.currentTarget.dataset.code;
    if (code === this.data.selectedType) return;

    this.setData({
      selectedType: code,
      page: 1,
      products: [],
      noMore: false
    });
    this.loadProducts();
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    });
  }
});
