module.exports = (sequelize, DataTypes) => {
  const ShopSetting = sequelize.define('ShopSetting', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      comment: '设置ID'
    },
    logo_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '店铺LOGO URL，200*200px'
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '店铺介绍'
    },
    shop_images: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: '门店实景图数组，最多3张'
    },
    wechat_qr_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '企业微信二维码URL'
    },
    group_qr_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '微信群二维码URL'
    },
    address: {
      type: DataTypes.STRING(200),
      allowNull: true,
      comment: '门店地址'
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
      comment: '店主手机号'
    },
    business_hours: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: '营业时间，如9:00-21:00'
    },
    share_title: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: '分享标题'
    },
    share_cover_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '分享封面图URL，640*320px'
    }
  }, {
    tableName: 'shop_settings',
    timestamps: true,
    createdAt: false,
    updatedAt: 'updated_at'
  });

  return ShopSetting;
};
