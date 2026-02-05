const db = require('../models');
const { Op } = db.Sequelize;

async function getRecommendedProducts(req, res) {
  try {
    const products = await db.Product.findAll({
      where: {
        is_recommended: 1,
        status: 1
      },
      order: [['sort_order', 'ASC']],
      limit: 8,
      include: [{
        model: db.ProductImage,
        as: 'images',
        where: { sort_order: 0 },
        required: false
      }]
    });

    const result = products.map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      main_image: p.images && p.images.length > 0 ? p.images[0].image_url : '',
      category_age: p.category_age,
      category_type: p.category_type
    }));

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('获取推荐商品失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '获取推荐商品失败'
      }
    });
  }
}

async function getProductList(req, res) {
  try {
    const { category_age, category_type, keyword, status, page = 1, page_size = 20 } = req.query;
    const offset = (page - 1) * page_size;

    const where = {};
    if (category_age) where.category_age = category_age;
    if (category_type) where.category_type = category_type;
    if (status !== undefined && status !== '') where.status = parseInt(status);
    if (keyword) {
      where[Op.or] = [
        { name: { [Op.like]: `%${keyword}%` } }
      ];
    }

    const { count, rows } = await db.Product.findAndCountAll({
      where,
      order: [['sort_order', 'ASC']],
      offset: parseInt(offset),
      limit: parseInt(page_size),
      include: [{
        model: db.ProductImage,
        as: 'images',
        order: [['sort_order', 'ASC']],
        required: false
      }]
    });

    const result = rows.map(p => ({
      id: p.id,
      name: p.name,
      specs: p.specs,
      price: p.price,
      description: p.description,
      main_image: p.images && p.images.length > 0 ? p.images[0].image_url : '',
      images: p.images || [],
      category_age: p.category_age,
      category_type: p.category_type,
      is_recommended: p.is_recommended,
      status: p.status,
      sort_order: p.sort_order
    }));

    res.json({
      success: true,
      data: {
        total: count,
        page: parseInt(page),
        page_size: parseInt(page_size),
        list: result
      }
    });
  } catch (error) {
    console.error('获取商品列表失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '获取商品列表失败'
      }
    });
  }
}

async function getProductDetail(req, res) {
  try {
    const { id } = req.params;
    const product = await db.Product.findByPk(id, {
      include: [{
        model: db.ProductImage,
        as: 'images',
        order: [['sort_order', 'ASC']],
        required: false
      }]
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '商品不存在'
        }
      });
    }

    const result = {
      id: product.id,
      name: product.name,
      specs: product.specs,
      price: product.price,
      description: product.description,
      category_age: product.category_age,
      category_type: product.category_type,
      images: product.images || []
    };

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('获取商品详情失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '获取商品详情失败'
      }
    });
  }
}

async function createProduct(req, res) {
  try {
    const { name, specs, price, description, category_age, category_type, images, is_recommended, status, sort_order } = req.body;

    const product = await db.Product.create({
      name,
      specs,
      price,
      description,
      category_age,
      category_type,
      is_recommended: is_recommended || 0,
      status: status !== undefined ? status : 1,
      sort_order: sort_order || 0
    });

    if (images && images.length > 0) {
      await db.ProductImage.bulkCreate(
        images.map((img, index) => ({
          product_id: product.id,
          image_url: img.image_url,
          sort_order: index + 1
        }))
      );
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('创建商品失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '创建商品失败'
      }
    });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, specs, price, description, category_age, category_type, images, is_recommended, status, sort_order } = req.body;

    const product = await db.Product.findByPk(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '商品不存在'
        }
      });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (specs !== undefined) updateData.specs = specs;
    if (price !== undefined) updateData.price = price;
    if (description !== undefined) updateData.description = description;
    if (category_age !== undefined) updateData.category_age = category_age;
    if (category_type !== undefined) updateData.category_type = category_type;
    if (is_recommended !== undefined) updateData.is_recommended = is_recommended;
    if (status !== undefined) updateData.status = status;
    if (sort_order !== undefined) updateData.sort_order = sort_order;

    await product.update(updateData);

    if (images && images.length > 0) {
      await db.ProductImage.destroy({ where: { product_id: id } });
      await db.ProductImage.bulkCreate(
        images.map((img, index) => ({
          product_id: id,
          image_url: img.image_url,
          sort_order: index + 1
        }))
      );
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('更新商品失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '更新商品失败'
      }
    });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const product = await db.Product.findByPk(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '商品不存在'
        }
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: '删除成功'
    });
  } catch (error) {
    console.error('删除商品失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '删除商品失败'
      }
    });
  }
}

module.exports = {
  getRecommendedProducts,
  getProductList,
  getProductDetail,
  createProduct,
  updateProduct,
  deleteProduct
};
