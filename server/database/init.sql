CREATE DATABASE IF NOT EXISTS kids_shop DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE kids_shop;

CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID',
  type VARCHAR(20) NOT NULL COMMENT '分类类型：age/type',
  code VARCHAR(20) NOT NULL COMMENT '分类代码',
  name VARCHAR(50) NOT NULL COMMENT '分类名称',
  icon_url VARCHAR(500) DEFAULT NULL COMMENT '分类图标URL',
  sort_order INT DEFAULT 0 COMMENT '排序，数字越小越靠前',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  UNIQUE KEY uk_type_code (type, code),
  INDEX idx_type (type),
  INDEX idx_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分类表';

CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '商品ID',
  name VARCHAR(50) NOT NULL COMMENT '商品名称，限50字',
  specs VARCHAR(100) DEFAULT NULL COMMENT '核心规格，限100字',
  price DECIMAL(10,2) NOT NULL COMMENT '零售价',
  description VARCHAR(200) DEFAULT NULL COMMENT '商品详情，限200字',
  category_age VARCHAR(20) DEFAULT NULL COMMENT '年龄段分类：baby/small/big',
  category_type VARCHAR(20) DEFAULT NULL COMMENT '品类分类：top/pants/suit/accessory',
  is_recommended TINYINT(1) DEFAULT 0 COMMENT '是否推荐到首页：0否，1是',
  status TINYINT(1) DEFAULT 1 COMMENT '商品状态：0下架，1上架',
  sort_order INT DEFAULT 0 COMMENT '排序，数字越小越靠前',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  INDEX idx_category_age (category_age),
  INDEX idx_category_type (category_type),
  INDEX idx_status (status),
  INDEX idx_is_recommended (is_recommended),
  INDEX idx_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品表';

CREATE TABLE IF NOT EXISTS product_images (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '图片ID',
  product_id INT NOT NULL COMMENT '商品ID',
  image_url VARCHAR(500) NOT NULL COMMENT '图片URL',
  sort_order INT DEFAULT 0 COMMENT '排序，数字越小越靠前',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  INDEX idx_product_id (product_id),
  INDEX idx_sort_order (sort_order),
  CONSTRAINT fk_product_images_product_id FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品图片表';

CREATE TABLE IF NOT EXISTS shop_settings (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '设置ID',
  logo_url VARCHAR(500) DEFAULT NULL COMMENT '店铺LOGO URL，200*200px',
  description VARCHAR(500) DEFAULT NULL COMMENT '店铺介绍',
  shop_images JSON DEFAULT NULL COMMENT '门店实景图数组，最多3张',
  wechat_qr_url VARCHAR(500) DEFAULT NULL COMMENT '企业微信二维码URL',
  group_qr_url VARCHAR(500) DEFAULT NULL COMMENT '微信群二维码URL',
  address VARCHAR(200) DEFAULT NULL COMMENT '门店地址',
  phone VARCHAR(20) DEFAULT NULL COMMENT '店主手机号',
  business_hours VARCHAR(50) DEFAULT NULL COMMENT '营业时间，如9:00-21:00',
  share_title VARCHAR(100) DEFAULT NULL COMMENT '分享标题',
  share_cover_url VARCHAR(500) DEFAULT NULL COMMENT '分享封面图URL，640*320px',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='店铺设置表';

CREATE TABLE IF NOT EXISTS admins (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '管理员ID',
  username VARCHAR(50) NOT NULL COMMENT '用户名',
  password VARCHAR(255) NOT NULL COMMENT '密码（bcrypt加密）',
  last_login_at TIMESTAMP NULL DEFAULT NULL COMMENT '最后登录时间',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  UNIQUE KEY uk_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员表';

INSERT INTO categories (type, code, name, icon_url, sort_order) VALUES
('age', 'baby', '婴童0-3岁', '/icons/baby.png', 1),
('age', 'small', '小童3-6岁', '/icons/small.png', 2),
('age', 'big', '大童6-12岁', '/icons/big.png', 3),
('type', 'top', '上衣', '/icons/top.png', 1),
('type', 'pants', '裤子', '/icons/pants.png', 2),
('type', 'suit', '套装', '/icons/suit.png', 3),
('type', 'accessory', '配饰', '/icons/accessory.png', 4);

INSERT INTO shop_settings (logo_url, description, address, phone, business_hours, share_title) VALUES
('/logo.png', '本店经营童装10年，主营0-12岁高品质童装，欢迎到店选购',
 '上海市浦东新区XX路XX号', '13800138000', '9:00-21:00', 'XX童装-0-12岁高品质服饰');

INSERT INTO admins (username, password) VALUES
('admin', '$2b$10$SjVO4SaaTo742P.gJ5fb8OZjFUN3xdbg4sPD3Pnh710CZjpn4Aw1u');
