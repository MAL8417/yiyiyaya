module.exports = (sequelize, DataTypes) => {
  const ProductImage = sequelize.define('ProductImage', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      comment: '图片ID'
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: '商品ID'
    },
    image_url: {
      type: DataTypes.STRING(500),
      allowNull: false,
      comment: '图片URL'
    },
    sort_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      comment: '排序，数字越小越靠前'
    }
  }, {
    tableName: 'product_images',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
      { fields: ['product_id'], name: 'idx_product_id' },
      { fields: ['sort_order'], name: 'idx_sort_order' }
    ]
  });

  return ProductImage;
};
