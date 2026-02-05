const db = require('../models');
const { compressImage } = require('../services/imageService');
const { uploadFile } = require('../services/cosService');
const upload = require('../middleware/upload').single('file');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const config = require('../config');

async function uploadImage(req, res) {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'UPLOAD_FAILED',
          message: err.message
        }
      });
    }

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'UPLOAD_FAILED',
            message: '请选择要上传的图片'
          }
        });
      }

      const compressed = await compressImage(req.file.buffer);
      
      let url;
      const storageType = config.upload.storage;

      if (storageType === 'cos') {
        try {
          url = await uploadFile(compressed, req.file.originalname);
        } catch (cosError) {
          console.warn('COS上传失败，使用本地存储:', cosError.message);
          const uploadsDir = path.join(__dirname, '../uploads');
          if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
          }
          const ext = path.extname(req.file.originalname);
          const filename = Date.now() + '_' + crypto.randomBytes(8).toString('hex') + ext;
          const filepath = path.join(uploadsDir, filename);
          fs.writeFileSync(filepath, compressed);
          url = `/uploads/${filename}`;
        }
      } else {
        const uploadsDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }
        const ext = path.extname(req.file.originalname);
        const filename = Date.now() + '_' + crypto.randomBytes(8).toString('hex') + ext;
        const filepath = path.join(uploadsDir, filename);
        fs.writeFileSync(filepath, compressed);
        url = `/uploads/${filename}`;
      }

      res.json({
        success: true,
        data: {
          url,
          size: compressed.length
        }
      });
    } catch (error) {
      console.error('上传图片失败', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'UPLOAD_FAILED',
          message: '上传图片失败'
        }
      });
    }
  });
}

module.exports = {
  uploadImage
};
