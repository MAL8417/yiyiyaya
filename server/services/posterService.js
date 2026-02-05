const { createCanvas, loadImage, registerFont } = require('canvas');
const QRCode = require('qrcode');
const db = require('../models');

async function generateProductPoster(productId) {
  try {
    const product = await db.Product.findByPk(productId, {
      include: [{
        model: db.ProductImage,
        as: 'images',
        order: [['sort_order', 'ASC']]
      }]
    });

    if (!product) {
      throw new Error('商品不存在');
    }

    const shopSetting = await db.ShopSetting.findOne();

    const canvas = createCanvas(750, 1334);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 750, 1334);

    if (product.images && product.images.length > 0) {
      const mainImage = await loadImage(product.images[0].image_url);
      ctx.drawImage(mainImage, 0, 0, 750, 750);
    }

    ctx.fillStyle = '#333333';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(product.name, 30, 820);

    ctx.fillStyle = '#FF6B00';
    ctx.font = 'bold 48px sans-serif';
    ctx.fillText(`￥${product.price}`, 30, 890);

    if (shopSetting) {
      if (shopSetting.logo_url) {
        try {
          const logo = await loadImage(shopSetting.logo_url);
          ctx.drawImage(logo, 30, 920, 80, 80);
        } catch (error) {
          console.error('加载LOGO失败', error);
        }
      }

      ctx.fillStyle = '#666666';
      ctx.font = '24px sans-serif';
      ctx.fillText(shopSetting.description || '', 120, 960);

      const qrCodeData = await QRCode.toDataURL(`https://your-domain.com/pages/detail/detail?id=${product.id}`, {
        width: 200
      });
      const qrCode = await loadImage(qrCodeData);
      ctx.drawImage(qrCode, 500, 920, 200, 200);
    }

    return canvas.toBuffer('image/png');
  } catch (error) {
    throw new Error('生成商品海报失败：' + error.message);
  }
}

async function generateShopPoster() {
  try {
    const shopSetting = await db.ShopSetting.findOne();

    if (!shopSetting) {
      throw new Error('店铺设置不存在');
    }

    const canvas = createCanvas(750, 1334);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 750, 1334);

    if (shopSetting.logo_url) {
      try {
        const logo = await loadImage(shopSetting.logo_url);
        ctx.drawImage(logo, 325, 50, 100, 100);
      } catch (error) {
        console.error('加载LOGO失败', error);
      }
    }

    ctx.fillStyle = '#333333';
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('XX童装店', 375, 200);

    if (shopSetting.shop_images && shopSetting.shop_images.length > 0) {
      try {
        const shopImage = await loadImage(shopSetting.shop_images[0]);
        ctx.drawImage(shopImage, 50, 250, 650, 400);
      } catch (error) {
        console.error('加载门店图片失败', error);
      }
    }

    ctx.fillStyle = '#666666';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(shopSetting.description || '', 50, 700);

    if (shopSetting.address) {
      ctx.fillText(`📍 ${shopSetting.address}`, 50, 750);
    }

    if (shopSetting.phone) {
      ctx.fillText(`📞 ${shopSetting.phone}`, 50, 790);
    }

    if (shopSetting.business_hours) {
      ctx.fillText(`⏰ ${shopSetting.business_hours}`, 50, 830);
    }

    const qrCodeData = await QRCode.toDataURL('https://your-domain.com/pages/index/index', {
      width: 200
    });
    const qrCode = await loadImage(qrCodeData);
    ctx.drawImage(qrCode, 275, 900, 200, 200);

    ctx.fillStyle = '#333333';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('扫码进入小程序', 375, 1150);

    return canvas.toBuffer('image/png');
  } catch (error) {
    throw new Error('生成店铺海报失败：' + error.message);
  }
}

module.exports = {
  generateProductPoster,
  generateShopPoster
};
