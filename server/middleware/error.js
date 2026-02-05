function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_PARAMS',
        message: '请求参数错误'
      }
    });
  }

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_PARAMS',
        message: err.message
      }
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_PARAMS',
        message: '数据已存在'
      }
    });
  }

  if (err.message && err.message.includes('只支持JPG和PNG格式图片')) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'IMAGE_FORMAT_ERROR',
        message: '只支持JPG和PNG格式图片'
      }
    });
  }

  if (err.message && err.message.includes('File too large')) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'IMAGE_SIZE_ERROR',
        message: `图片大小不能超过${config.upload.maxSize / 1024 / 1024}MB`
      }
    });
  }

  res.status(500).json({
    success: false,
    error: {
      code: 'SERVER_ERROR',
      message: '服务器内部错误'
    }
  });
}

module.exports = errorHandler;
