module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      comment: '分类ID'
    },
    type: {
      type: DataTypes.STRING(20),
      allowNull: false,
      comment: '分类类型：age/type'
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      comment: '分类代码'
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: '分类名称'
    },
    icon_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
      comment: '分类图标URL'
    },
    sort_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      comment: '排序，数字越小越靠前'
    }
  }, {
    tableName: 'categories',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { unique: true, fields: ['type', 'code'], name: 'uk_type_code' },
      { fields: ['type'], name: 'idx_type' },
      { fields: ['sort_order'], name: 'idx_sort_order' }
    ]
  });

  return Category;
};
