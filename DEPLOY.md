# 静态页面部署指南

本指南说明如何将项目构建成静态页面并部署到 Nginx。

## 前置要求

- Node.js 16+ 和 npm/yarn
- Nginx（部署服务器上）

## 构建步骤

### 1. 配置 API 地址

在构建前，确保设置正确的 API 地址环境变量：

```bash
# 本地开发环境 API
export NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# 生产环境 API（替换为实际的后端 API 地址）
export NEXT_PUBLIC_API_BASE_URL=http://124.70.95.93:9000
```

### 2. 安装依赖

```bash
npm install
# 或
yarn install
```

### 3. 构建静态文件

```bash
# 使用本地 API 地址构建
npm run build:static:local

# 或使用生产 API 地址构建（需要先设置环境变量）
npm run build:static:prod

# 或手动设置环境变量后构建
NEXT_PUBLIC_API_BASE_URL=http://124.70.95.93:9000 npm run build:static
```

构建完成后，静态文件会生成在 `out` 目录中。

### 4. 检查构建结果

构建成功后，检查 `out` 目录：

```bash
ls -la out/
```

应该包含以下内容：
- `index.html` - 主页面
- `_next/` - Next.js 静态资源
- 其他静态文件

## Nginx 部署

### 1. 复制文件到 Nginx 目录

将 `out` 目录中的所有文件复制到 Nginx 的 HTML 目录：

```bash
# 方式一：直接复制到默认目录
sudo cp -r out/* /usr/share/nginx/html/

# 方式二：复制到自定义目录（推荐）
sudo mkdir -p /var/www/boy-tv-console
sudo cp -r out/* /var/www/boy-tv-console/
```

### 2. 配置 Nginx

复制示例配置文件：

```bash
sudo cp nginx.conf.example /etc/nginx/sites-available/boy-tv-console
```

编辑配置文件，修改以下内容：

```bash
sudo nano /etc/nginx/sites-available/boy-tv-console
```

主要修改项：
- `server_name`: 改为你的域名或使用 `_` 表示所有域名
- `root`: 改为你复制文件的实际路径（如 `/var/www/boy-tv-console`）

### 3. 启用站点

```bash
# 创建软链接
sudo ln -s /etc/nginx/sites-available/boy-tv-console /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重新加载 Nginx
sudo systemctl reload nginx
# 或
sudo service nginx reload
```

### 4. 设置文件权限

确保 Nginx 可以读取文件：

```bash
sudo chown -R www-data:www-data /var/www/boy-tv-console
sudo chmod -R 755 /var/www/boy-tv-console
```

## 验证部署

1. 在浏览器中访问你的域名或服务器 IP
2. 检查浏览器控制台是否有错误
3. 测试页面路由是否正常工作
4. 测试 API 调用是否正常（需要确保后端 API 可访问）

## 常见问题

### 1. 路由 404 错误

确保 Nginx 配置中有以下配置：

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 2. API 请求失败

- 检查 `NEXT_PUBLIC_API_BASE_URL` 环境变量是否正确设置
- 检查后端 API 是否可访问
- 检查 CORS 配置（如果 API 在不同域名）

### 3. 静态资源加载失败

- 检查 `out` 目录是否完整复制
- 检查文件权限
- 检查 Nginx 配置中的 `root` 路径是否正确

### 4. 构建失败

- 确保所有依赖已安装
- 检查 Node.js 版本是否符合要求
- 查看构建日志中的具体错误信息

## 更新部署

当需要更新时：

1. 重新构建：
   ```bash
   npm run build:static:prod
   ```

2. 备份旧文件（可选）：
   ```bash
   sudo cp -r /var/www/boy-tv-console /var/www/boy-tv-console.backup
   ```

3. 复制新文件：
   ```bash
   sudo cp -r out/* /var/www/boy-tv-console/
   ```

4. 重新加载 Nginx：
   ```bash
   sudo systemctl reload nginx
   ```

## 注意事项

1. **API 地址配置**：构建时设置的 `NEXT_PUBLIC_API_BASE_URL` 会被编译到静态文件中，后续无法修改。如需更改，需要重新构建。

2. **客户端路由**：由于是静态导出，所有路由都在客户端处理。确保 Nginx 配置正确支持 SPA 路由。

3. **环境变量**：只有以 `NEXT_PUBLIC_` 开头的环境变量会被编译到客户端代码中。

4. **图片优化**：静态导出模式下，Next.js 的图片优化功能被禁用（`images.unoptimized: true`）。

