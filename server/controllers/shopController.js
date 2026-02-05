const db = require('../models');

async function getShopInfo(req, res) {
  try {
    const shopInfo = await db.ShopSetting.findOne();
    res.json({
      success: true,
      data: shopInfo
    });
  } catch (error) {
    console.error('获取店铺信息失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '获取店铺信息失败'
      }
    });
  }
}

async function updateShopInfo(req, res) {
  try {
    const { logo_url, description, address, phone, business_hours, share_title } = req.body;

    let shopInfo = await db.ShopSetting.findOne();
    
    if (shopInfo) {
      await shopInfo.update({
        logo_url: logo_url !== undefined ? logo_url : shopInfo.logo_url,
        description: description !== undefined ? description : shopInfo.description,
        address: address !== undefined ? address : shopInfo.address,
        phone: phone !== undefined ? phone : shopInfo.phone,
        business_hours: business_hours !== undefined ? business_hours : shopInfo.business_hours,
        share_title: share_title !== undefined ? share_title : shopInfo.share_title
      });
    } else {
      shopInfo = await db.ShopSetting.create({
        logo_url,
        description,
        address,
        phone,
        business_hours,
        share_title
      });
    }

    res.json({
      success: true,
      data: shopInfo
    });
  } catch (error) {
    console.error('更新店铺信息失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '更新店铺信息失败'
      }
    });
  }
}

module.exports = {
  getShopInfo,
  updateShopInfo
};
