# 童装实体店小程序项目

## 项目结构

```
yiyiyaya/
├── server/          # 后端服务 (Node.js + Express)
├── miniprogram/     # 微信小程序前端
├── admin/           # 店主端后台管理系统 (Vue 3)
└── database/        # 数据库脚本
```

## 快速开始

### 1. 数据库初始化

```bash
# 创建数据库
mysql -u root -p < database/init.sql
```

### 2. 后端服务

```bash
cd server
npm install
npm run dev
```

后端服务将在 http://localhost:3000 启动

### 3. 微信小程序

1. 使用微信开发者工具打开 `miniprogram` 目录
2. 在 `miniprogram/utils/config.js` 中配置后端API地址
3. 点击编译运行

### 4. 店主端后台

```bash
cd admin
npm install
npm run dev
```

后台管理系统将在 http://localhost:5173 启动

## 默认账号

- 管理员账号: admin
- 管理员密码: admin123

## 技术栈

- **后端**: Node.js + Express + MySQL
- **小程序**: 微信小程序原生开发
- **后台**: Vue 3 + Element Plus + Vite

## 功能特性

### 用户端小程序
- 首页展示推荐商品和全部商品
- 商品分类浏览（年龄段+品类）
- 商品详情查看
- 联系店主（微信/电话）
- 商品分享

### 店主端后台
- 商品管理（增删改查）
- 商品图片上传
- 店铺信息设置
- 数据统计

## 注意事项

1. 首次运行需要配置数据库连接信息
2. 小程序需要在微信公众平台配置服务器域名
3. 图片上传需要配置腾讯云COS或本地存储
