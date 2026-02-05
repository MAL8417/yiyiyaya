const api = require('../../utils/api.js');

Page({
  data: {
    productId: null,
    product: null,
    shopInfo: null,
    currentImageIndex: 0,
    loading: true
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        productId: options.id
      });
      this.loadProductDetail();
      this.loadShopInfo();
    }
  },

  onShareAppMessage() {
    const { product, shopInfo } = this.data;
    return {
      title: product ? product.name : 'XX童装',
      path: `/pages/detail/detail?id=${this.data.productId}`,
      imageUrl: shopInfo ? shopInfo.share_cover_url : ''
    };
  },

  async loadProductDetail() {
    try {
      const res = await api.product.getDetail(this.data.productId);
      if (res.success) {
        this.setData({
          product: res.data,
          loading: false
        });
      }
    } catch (error) {
      console.error('加载商品详情失败', error);
      this.setData({
        loading: false
      });
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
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

  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    const urls = this.data.product.images.map(img => img.image_url);
    wx.previewImage({
      current: urls[index],
      urls: urls
    });
  },

  makePhoneCall() {
    const { shopInfo } = this.data;
    if (shopInfo && shopInfo.phone) {
      wx.makePhoneCall({
        phoneNumber: shopInfo.phone
      });
    }
  }
});
