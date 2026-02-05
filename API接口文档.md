# 童装实体店微信小程序V1.0 - API接口文档

## 一、接口概述

### 1.1 接口基础信息

- **基础URL**：`https://your-domain.com/api`
- **请求格式**：JSON
- **响应格式**：JSON
- **字符编码**：UTF-8
- **时间格式**：YYYY-MM-DD HH:mm:ss

### 1.2 通用响应格式

#### 成功响应

```json
{
  "success": true,
  "data": {},
  "message": "操作成功"
}
```

#### 失败响应

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误信息"
  }
}
```

### 1.3 HTTP状态码

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，需要登录 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### 1.4 错误码说明

| 错误码 | 说明 |
|--------|------|
| INVALID_PARAMS | 请求参数错误 |
| UNAUTHORIZED | 未授权 |
| FORBIDDEN | 禁止访问 |
| NOT_FOUND | 资源不存在 |
| SERVER_ERROR | 服务器错误 |
| UPLOAD_FAILED | 上传失败 |
| IMAGE_FORMAT_ERROR | 图片格式错误 |
| IMAGE_SIZE_ERROR | 图片大小错误 |

## 二、用户端接口

### 2.1 获取店铺信息

#### 接口信息

- **接口路径**：`GET /shop/info`
- **接口描述**：获取店铺基本信息
- **是否需要登录**：否

#### 请求参数

无

#### 响应数据

```json
{
  "success": true,
  "data": {
    "logo_url": "https://your-cos.com/logo.png",
    "description": "本店经营童装10年，主营0-12岁高品质童装",
    "shop_images": [
      "https://your-cos.com/shop1.jpg",
      "https://your-cos.com/shop2.jpg",
      "https://your-cos.com/shop3.jpg"
    ],
    "wechat_qr_url": "https://your-cos.com/wechat_qr.jpg",
    "group_qr_url": "https://your-cos.com/group_qr.jpg",
    "address": "上海市浦东新区XX路XX号",
    "phone": "13800138000",
    "business_hours": "9:00-21:00",
    "share_title": "XX童装-0-12岁高品质服饰",
    "share_cover_url": "https://your-cos.com/share_cover.jpg"
  }
}
```

### 2.2 获取分类列表

#### 接口信息

- **接口路径**：`GET /categories`
- **接口描述**：获取所有分类信息
- **是否需要登录**：否

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 分类类型：age/type，不传则返回所有 |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "age_categories": [
      {
        "id": 1,
        "code": "baby",
        "name": "婴童0-3岁",
        "icon_url": "https://your-cos.com/icons/baby.png",
        "sort_order": 1
      },
      {
        "id": 2,
        "code": "small",
        "name": "小童3-6岁",
        "icon_url": "https://your-cos.com/icons/small.png",
        "sort_order": 2
      },
      {
        "id": 3,
        "code": "big",
        "name": "大童6-12岁",
        "icon_url": "https://your-cos.com/icons/big.png",
        "sort_order": 3
      }
    ],
    "type_categories": [
      {
        "id": 4,
        "code": "top",
        "name": "上衣",
        "icon_url": "https://your-cos.com/icons/top.png",
        "sort_order": 1
      },
      {
        "id": 5,
        "code": "pants",
        "name": "裤子",
        "icon_url": "https://your-cos.com/icons/pants.png",
        "sort_order": 2
      },
      {
        "id": 6,
        "code": "suit",
        "name": "套装",
        "icon_url": "https://your-cos.com/icons/suit.png",
        "sort_order": 3
      },
      {
        "id": 7,
        "code": "accessory",
        "name": "配饰",
        "icon_url": "https://your-cos.com/icons/accessory.png",
        "sort_order": 4
      }
    ]
  }
}
```

### 2.3 获取推荐商品

#### 接口信息

- **接口路径**：`GET /products/recommended`
- **接口描述**：获取首页推荐商品（最多8款）
- **是否需要登录**：否

#### 请求参数

无

#### 响应数据

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "春季连衣裙",
      "price": 99.00,
      "main_image": "https://your-cos.com/products/1_main.jpg",
      "category_age": "small",
      "category_type": "suit"
    },
    {
      "id": 2,
      "name": "夏季T恤",
      "price": 59.00,
      "main_image": "https://your-cos.com/products/2_main.jpg",
      "category_age": "big",
      "category_type": "top"
    }
  ]
}
```

### 2.4 获取商品列表

#### 接口信息

- **接口路径**：`GET /products/list`
- **接口描述**：获取商品列表（分页）
- **是否需要登录**：否

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category_age | String | 否 | 年龄段分类：baby/small/big |
| category_type | String | 否 | 品类分类：top/pants/suit/accessory |
| page | Integer | 否 | 页码，默认1 |
| page_size | Integer | 否 | 每页数量，默认20 |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "total": 50,
    "page": 1,
    "page_size": 20,
    "list": [
      {
        "id": 1,
        "name": "春季连衣裙",
        "specs": "100-140码/粉蓝",
        "price": 99.00,
        "main_image": "https://your-cos.com/products/1_main.jpg",
        "category_age": "small",
        "category_type": "suit"
      },
      {
        "id": 2,
        "name": "夏季T恤",
        "specs": "100-140码/白色",
        "price": 59.00,
        "main_image": "https://your-cos.com/products/2_main.jpg",
        "category_age": "big",
        "category_type": "top"
      }
    ]
  }
}
```

### 2.5 获取商品详情

#### 接口信息

- **接口路径**：`GET /products/:id`
- **接口描述**：获取商品详细信息
- **是否需要登录**：否

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 商品ID（路径参数） |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "春季连衣裙",
    "specs": "100-140码/粉蓝",
    "price": 99.00,
    "description": "纯棉面料，透气舒适，做工精细，适合春秋穿",
    "category_age": "small",
    "category_type": "suit",
    "images": [
      {
        "id": 1,
        "image_url": "https://your-cos.com/products/1_1.jpg",
        "sort_order": 1
      },
      {
        "id": 2,
        "image_url": "https://your-cos.com/products/1_2.jpg",
        "sort_order": 2
      }
    ]
  }
}
```

### 2.6 生成商品海报

#### 接口信息

- **接口路径**：`GET /poster/product/:id`
- **接口描述**：生成商品海报
- **是否需要登录**：否

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 商品ID（路径参数） |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "poster_url": "https://your-cos.com/posters/product_1.png"
  }
}
```

### 2.7 生成店铺海报

#### 接口信息

- **接口路径**：`GET /poster/shop`
- **接口描述**：生成店铺海报
- **是否需要登录**：否

#### 请求参数

无

#### 响应数据

```json
{
  "success": true,
  "data": {
    "poster_url": "https://your-cos.com/posters/shop.png"
  }
}
```

## 三、店主端接口

### 3.1 管理员登录

#### 接口信息

- **接口路径**：`POST /admin/login`
- **接口描述**：管理员登录
- **是否需要登录**：否

#### 请求参数

```json
{
  "username": "admin",
  "password": "password123"
}
```

#### 响应数据

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "username": "admin"
    }
  }
}
```

### 3.2 管理员登出

#### 接口信息

- **接口路径**：`POST /admin/logout`
- **接口描述**：管理员登出
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
```

#### 请求参数

无

#### 响应数据

```json
{
  "success": true,
  "message": "登出成功"
}
```

### 3.3 新增商品

#### 接口信息

- **接口路径**：`POST /products`
- **接口描述**：新增商品
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: application/json
```

#### 请求参数

```json
{
  "name": "春季连衣裙",
  "specs": "100-140码/粉蓝",
  "price": 99.00,
  "description": "纯棉面料，透气舒适，做工精细，适合春秋穿",
  "category_age": "small",
  "category_type": "suit",
  "is_recommended": true,
  "sort_order": 1,
  "images": [
    "https://your-cos.com/products/1_1.jpg",
    "https://your-cos.com/products/1_2.jpg"
  ]
}
```

#### 响应数据

```json
{
  "success": true,
  "data": {
    "id": 1,
    "message": "商品添加成功"
  }
}
```

### 3.4 编辑商品

#### 接口信息

- **接口路径**：`PUT /products/:id`
- **接口描述**：编辑商品信息
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: application/json
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 商品ID（路径参数） |

```json
{
  "name": "春季连衣裙",
  "specs": "100-140码/粉蓝",
  "price": 99.00,
  "description": "纯棉面料，透气舒适，做工精细，适合春秋穿",
  "category_age": "small",
  "category_type": "suit",
  "is_recommended": true,
  "sort_order": 1,
  "images": [
    "https://your-cos.com/products/1_1.jpg",
    "https://your-cos.com/products/1_2.jpg"
  ]
}
```

#### 响应数据

```json
{
  "success": true,
  "message": "商品更新成功"
}
```

### 3.5 下架商品

#### 接口信息

- **接口路径**：`DELETE /products/:id`
- **接口描述**：下架商品（软删除）
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 商品ID（路径参数） |

#### 响应数据

```json
{
  "success": true,
  "message": "商品下架成功"
}
```

### 3.6 批量下架商品

#### 接口信息

- **接口路径**：`POST /products/batch-offline`
- **接口描述**：批量下架商品
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: application/json
```

#### 请求参数

```json
{
  "product_ids": [1, 2, 3, 4, 5]
}
```

#### 响应数据

```json
{
  "success": true,
  "message": "批量下架成功，共下架5件商品"
}
```

### 3.7 获取商品列表（店主端）

#### 接口信息

- **接口路径**：`GET /admin/products`
- **接口描述**：获取商品列表（支持搜索和筛选）
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| keyword | String | 否 | 搜索关键词（商品名称） |
| category_age | String | 否 | 年龄段分类 |
| category_type | String | 否 | 品类分类 |
| status | Integer | 否 | 状态：0下架，1上架 |
| page | Integer | 否 | 页码，默认1 |
| page_size | Integer | 否 | 每页数量，默认20 |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "total": 50,
    "page": 1,
    "page_size": 20,
    "list": [
      {
        "id": 1,
        "name": "春季连衣裙",
        "specs": "100-140码/粉蓝",
        "price": 99.00,
        "category_age": "small",
        "category_type": "suit",
        "is_recommended": true,
        "status": 1,
        "sort_order": 1,
        "created_at": "2024-01-01 10:00:00"
      }
    ]
  }
}
```

### 3.8 编辑分类

#### 接口信息

- **接口路径**：`PUT /categories/:id`
- **接口描述**：编辑分类信息
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: application/json
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 分类ID（路径参数） |

```json
{
  "name": "婴童0-3岁",
  "icon_url": "https://your-cos.com/icons/baby.png"
}
```

#### 响应数据

```json
{
  "success": true,
  "message": "分类更新成功"
}
```

### 3.9 更新店铺设置

#### 接口信息

- **接口路径**：`PUT /shop/settings`
- **接口描述**：更新店铺设置
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: application/json
```

#### 请求参数

```json
{
  "logo_url": "https://your-cos.com/logo.png",
  "description": "本店经营童装10年，主营0-12岁高品质童装",
  "shop_images": [
    "https://your-cos.com/shop1.jpg",
    "https://your-cos.com/shop2.jpg",
    "https://your-cos.com/shop3.jpg"
  ],
  "wechat_qr_url": "https://your-cos.com/wechat_qr.jpg",
  "group_qr_url": "https://your-cos.com/group_qr.jpg",
  "address": "上海市浦东新区XX路XX号",
  "phone": "13800138000",
  "business_hours": "9:00-21:00",
  "share_title": "XX童装-0-12岁高品质服饰",
  "share_cover_url": "https://your-cos.com/share_cover.jpg"
}
```

#### 响应数据

```json
{
  "success": true,
  "message": "店铺设置更新成功"
}
```

### 3.10 上传图片

#### 接口信息

- **接口路径**：`POST /upload/image`
- **接口描述**：上传图片（自动压缩并上传到COS）
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| file | File | 是 | 图片文件（JPG/PNG，≤5MB） |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "url": "https://your-cos.com/products/20240101_123456.jpg",
    "size": 150000,
    "width": 800,
    "height": 800
  }
}
```

### 3.11 批量上传图片

#### 接口信息

- **接口路径**：`POST /upload/images`
- **接口描述**：批量上传图片
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| files | File[] | 是 | 图片文件数组（最多8张） |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "urls": [
      "https://your-cos.com/products/20240101_123456_1.jpg",
      "https://your-cos.com/products/20240101_123456_2.jpg",
      "https://your-cos.com/products/20240101_123456_3.jpg"
    ],
    "count": 3
  }
}
```

### 3.12 生成商品海报（店主端）

#### 接口信息

- **接口路径**：`GET /admin/poster/product/:id`
- **接口描述**：生成商品海报
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
```

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Integer | 是 | 商品ID（路径参数） |

#### 响应数据

```json
{
  "success": true,
  "data": {
    "poster_url": "https://your-cos.com/posters/product_1.png"
  }
}
```

### 3.13 生成店铺海报（店主端）

#### 接口信息

- **接口路径**：`GET /admin/poster/shop`
- **接口描述**：生成店铺海报
- **是否需要登录**：是

#### 请求头

```
Authorization: Bearer {token}
```

#### 请求参数

无

#### 响应数据

```json
{
  "success": true,
  "data": {
    "poster_url": "https://your-cos.com/posters/shop.png"
  }
}
```

## 四、接口调用示例

### 4.1 微信小程序调用示例

```javascript
const request = require('../../utils/request')

Page({
  onLoad() {
    this.loadShopInfo()
    this.loadRecommendedProducts()
  },

  async loadShopInfo() {
    try {
      const res = await request.get('/shop/info')
      this.setData({
        shopInfo: res.data
      })
    } catch (error) {
      console.error('加载店铺信息失败', error)
    }
  },

  async loadRecommendedProducts() {
    try {
      const res = await request.get('/products/recommended')
      this.setData({
        recommendedProducts: res.data
      })
    } catch (error) {
      console.error('加载推荐商品失败', error)
    }
  }
})
```

### 4.2 店主端调用示例

```javascript
const request = require('../../utils/request')

Page({
  data: {
    token: wx.getStorageSync('token')
  },

  async addProduct(productData) {
    try {
      const res = await request.post('/products', productData, {
        header: {
          'Authorization': `Bearer ${this.data.token}`
        }
      })
      wx.showToast({
        title: '商品添加成功',
        icon: 'success'
      })
    } catch (error) {
      wx.showToast({
        title: '添加失败',
        icon: 'error'
      })
    }
  }
})
```

## 五、接口测试

### 5.1 使用Postman测试

1. 导入API集合
2. 配置环境变量（BASE_URL、TOKEN）
3. 执行测试用例

### 5.2 使用curl测试

```bash
# 获取店铺信息
curl -X GET https://your-domain.com/api/shop/info

# 管理员登录
curl -X POST https://your-domain.com/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'

# 新增商品
curl -X POST https://your-domain.com/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"春季连衣裙","price":99.00}'
```

## 六、接口安全

### 6.1 身份验证

- 使用JWT进行身份验证
- Token有效期：7天
- Token存储在HTTP Header中

### 6.2 请求限制

- 同一IP每分钟最多60次请求
- 超过限制返回429状态码

### 6.3 数据验证

- 所有输入参数进行验证
- 防止SQL注入
- 防止XSS攻击

## 七、接口版本控制

### 7.1 版本号规则

- 当前版本：v1.0
- 版本号格式：v{major}.{minor}.{patch}

### 7.2 版本兼容性

- 向后兼容
- 废弃接口提前通知
- 新增接口不影响现有接口

## 八、常见问题

### 8.1 如何处理图片上传失败？

1. 检查图片格式（仅支持JPG/PNG）
2. 检查图片大小（≤5MB）
3. 检查网络连接
4. 查看错误日志

### 8.2 如何处理Token过期？

1. 捕获401错误
2. 重新登录获取新Token
3. 更新本地存储的Token

### 8.3 如何处理分页加载？

1. 记录当前页码
2. 判断是否还有更多数据
3. 下滑时加载下一页
4. 合并新旧数据

### 8.4 如何处理网络错误？

1. 添加网络状态监听
2. 显示错误提示
3. 提供重试按钮
4. 缓存数据离线查看
