const db = require('../models');

async function getCategories(req, res) {
  try {
    const { type } = req.query;
    const where = type ? { type } : {};

    const categories = await db.Category.findAll({
      where,
      order: [['sort_order', 'ASC']]
    });

    const ageCategories = categories.filter(c => c.type === 'age');
    const typeCategories = categories.filter(c => c.type === 'type');

    res.json({
      success: true,
      data: {
        age_categories: ageCategories,
        type_categories: typeCategories
      }
    });
  } catch (error) {
    console.error('获取分类列表失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '获取分类列表失败'
      }
    });
  }
}

async function createCategory(req, res) {
  try {
    const { code, name, icon_url, type, sort_order } = req.body;

    const category = await db.Category.create({
      code,
      name,
      icon_url,
      type,
      sort_order: sort_order || 0
    });

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('创建分类失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '创建分类失败'
      }
    });
  }
}

async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { code, name, icon_url, type, sort_order } = req.body;

    const category = await db.Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '分类不存在'
        }
      });
    }

    const updateData = {};
    if (code !== undefined) updateData.code = code;
    if (name !== undefined) updateData.name = name;
    if (icon_url !== undefined) updateData.icon_url = icon_url;
    if (type !== undefined) updateData.type = type;
    if (sort_order !== undefined) updateData.sort_order = sort_order;

    await category.update(updateData);

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('更新分类失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '更新分类失败'
      }
    });
  }
}

async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    const category = await db.Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '分类不存在'
        }
      });
    }

    await category.destroy();

    res.json({
      success: true,
      message: '删除成功'
    });
  } catch (error) {
    console.error('删除分类失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '删除分类失败'
      }
    });
  }
}

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
