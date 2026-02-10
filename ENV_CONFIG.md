# 环境变量配置说明

## API 基础地址配置

项目支持通过环境变量 `NEXT_PUBLIC_API_BASE_URL` 来配置后端 API 地址。

### 本地开发环境

创建 `.env.local` 文件（已添加到 .gitignore），内容如下：

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

### 线上环境

部署时，在服务器上设置环境变量：

```bash
NEXT_PUBLIC_API_BASE_URL=http://124.70.95.93:9000
```

### 使用方式

#### 方式一：使用 npm/yarn 脚本（推荐）

```bash
# 本地开发（使用本地后端）
yarn dev:local

# 本地开发（使用线上后端）
yarn dev:prod

# 构建（本地环境）
yarn build:local

# 构建（线上环境）
yarn build:prod
```

#### 方式二：手动设置环境变量

```bash
# Linux/Mac
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080 yarn dev

# Windows (PowerShell)
$env:NEXT_PUBLIC_API_BASE_URL="http://localhost:8080"; yarn dev
```

### 默认值

如果不设置环境变量，默认使用 `http://localhost:8080`（本地开发环境）。

