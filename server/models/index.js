const { Sequelize } = require('sequelize');
const config = require('../config');

const sequelize = new Sequelize(
  config.database.database,
  config.database.user,
  config.database.password,
  {
    host: config.database.host,
    port: config.database.port,
    dialect: 'mysql',
    logging: config.database.logging,
    pool: config.database.pool,
    define: {
      timestamps: true,
      underscored: false,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  }
);

const db = {
  sequelize,
  Sequelize
};

db.Category = require('./Category')(sequelize, Sequelize);
db.Product = require('./Product')(sequelize, Sequelize);
db.ProductImage = require('./ProductImage')(sequelize, Sequelize);
db.ShopSetting = require('./ShopSetting')(sequelize, Sequelize);
db.Admin = require('./Admin')(sequelize, Sequelize);

db.Product.hasMany(db.ProductImage, { 
  foreignKey: 'product_id', 
  as: 'images',
  onDelete: 'CASCADE'
});

db.ProductImage.belongsTo(db.Product, { 
  foreignKey: 'product_id', 
  as: 'product' 
});

module.exports = db;
