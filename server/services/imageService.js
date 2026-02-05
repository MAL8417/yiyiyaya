const sharp = require('sharp');
const config = require('../config');

async function compressImage(buffer) {
  try {
    const image = sharp(buffer);
    const metadata = await image.metadata();

    let compressed = image;

    if (metadata.width > config.upload.compressMaxWidth || metadata.height > config.upload.compressMaxHeight) {
      compressed = compressed.resize(
        config.upload.compressMaxWidth,
        config.upload.compressMaxHeight,
        {
          fit: 'inside',
          withoutEnlargement: true
        }
      );
    }

    compressed = compressed.jpeg({
      quality: config.upload.compressQuality
    });

    const result = await compressed.toBuffer();
    return result;
  } catch (error) {
    throw new Error('图片压缩失败：' + error.message);
  }
}

async function getImageInfo(buffer) {
  try {
    const metadata = await sharp(buffer).metadata();
    return {
      width: metadata.width,
      height: metadata.height,
      format: metadata.format,
      size: buffer.length
    };
  } catch (error) {
    throw new Error('获取图片信息失败：' + error.message);
  }
}

module.exports = {
  compressImage,
  getImageInfo
};
