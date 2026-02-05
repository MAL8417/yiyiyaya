module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      comment: '商品ID'
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: '商品名称，限50字'
    },
    specs: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: '核心规格，限100字'
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: '零售价'
    },
    description: {
      type: DataTypes.STRING(200),
      allowNull: true,
      comment: '商品详情，限200字'
    },
    category_age: {
      type: DataTypes.STRING(20),
      allowNull: true,
      comment: '年龄段分类：baby/small/big'
    },
    category_type: {
      type: DataTypes.STRING(20),
      allowNull: true,
      comment: '品类分类：top/pants/suit/accessory'
    },
    is_recommended: {
      type: DataTypes.TINYINT(1),
      defaultValue: 0,
      comment: '是否推荐到首页：0否，1是'
    },
    status: {
      type: DataTypes.TINYINT(1),
      defaultValue: 1,
      comment: '商品状态：0下架，1上架'
    },
    sort_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      comment: '排序，数字越小越靠前'
    }
  }, {
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['category_age'], name: 'idx_category_age' },
      { fields: ['category_type'], name: 'idx_category_type' },
      { fields: ['status'], name: 'idx_status' },
      { fields: ['is_recommended'], name: 'idx_is_recommended' },
      { fields: ['sort_order'], name: 'idx_sort_order' }
    ]
  });

  return Product;
};
