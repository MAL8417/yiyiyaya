const api = require('../../utils/api.js');

Page({
  data: {
    shopInfo: null,
    ageCategories: [],
    typeCategories: [],
    selectedCategory: '',
    recommendedProducts: [],
    products: [],
    page: 1,
    pageSize: 20,
    loading: false,
    noMore: false
  },

  onLoad() {
    this.loadShopInfo();
    this.loadCategories();
    this.loadRecommendedProducts();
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

  async loadShopInfo() {
    try {
      const res = await api.shop.getInfo();
      if (res.success) {
        this.setData({
          shopInfo: res.data
        });
      }
    } catch (error) {
      console.error('加载店铺信息失败', error);
    }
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

  async loadRecommendedProducts() {
    try {
      const res = await api.product.getRecommended();
      if (res.success) {
        this.setData({
          recommendedProducts: res.data
        });
      }
    } catch (error) {
      console.error('加载推荐商品失败', error);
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

      if (this.data.selectedCategory) {
        params.category_age = this.data.selectedCategory;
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

  selectCategory(e) {
    const code = e.currentTarget.dataset.code;
    if (code === this.data.selectedCategory) return;

    this.setData({
      selectedCategory: code,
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
