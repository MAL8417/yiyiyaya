const db = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');

async function login(req, res) {
  try {
    const { username, password } = req.body;

    const admin = await db.Admin.findOne({ where: { username } });
    if (!admin) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: '用户名或密码错误'
        }
      });
    }

    const isValid = await bcrypt.compare(password, admin.password);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: '用户名或密码错误'
        }
      });
    }

    await admin.update({ last_login_at: new Date() });

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    res.json({
      success: true,
      data: {
        token,
        admin: {
          id: admin.id,
          username: admin.username
        }
      }
    });
  } catch (error) {
    console.error('登录失败', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '登录失败'
      }
    });
  }
}

async function logout(req, res) {
  res.json({
    success: true,
    message: '登出成功'
  });
}

module.exports = {
  login,
  logout
};
