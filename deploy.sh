#!/bin/bash

# 静态页面构建和部署脚本
# 使用方法: ./deploy.sh [local|prod] [nginx-path]

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 获取参数
ENV=${1:-prod}
NGINX_PATH=${2:-/var/www/boy-tv-console}

echo -e "${GREEN}开始构建静态页面...${NC}"

# 检查环境变量
if [ "$ENV" = "prod" ]; then
    if [ -z "$NEXT_PUBLIC_API_BASE_URL" ]; then
        echo -e "${YELLOW}警告: 未设置 NEXT_PUBLIC_API_BASE_URL 环境变量${NC}"
        echo -e "${YELLOW}请设置: export NEXT_PUBLIC_API_BASE_URL=http://124.70.95.93:9000${NC}"
        read -p "是否继续使用默认配置? (y/n) " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    echo -e "${GREEN}使用生产环境配置${NC}"
    npm run build:static:prod
elif [ "$ENV" = "local" ]; then
    echo -e "${GREEN}使用本地环境配置${NC}"
    npm run build:static:local
else
    echo -e "${RED}错误: 未知环境 '$ENV'，请使用 'local' 或 'prod'${NC}"
    exit 1
fi

# 检查构建结果
if [ ! -d "out" ]; then
    echo -e "${RED}错误: 构建失败，未找到 out 目录${NC}"
    exit 1
fi

echo -e "${GREEN}构建完成！${NC}"
echo -e "${YELLOW}构建输出目录: $(pwd)/out${NC}"

# 询问是否部署到 Nginx
read -p "是否部署到 Nginx? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${GREEN}开始部署到 Nginx...${NC}"
    
    # 检查目录是否存在
    if [ ! -d "$NGINX_PATH" ]; then
        echo -e "${YELLOW}创建目录: $NGINX_PATH${NC}"
        sudo mkdir -p "$NGINX_PATH"
    fi
    
    # 备份旧文件（如果存在）
    if [ "$(ls -A $NGINX_PATH 2>/dev/null)" ]; then
        BACKUP_PATH="${NGINX_PATH}.backup.$(date +%Y%m%d_%H%M%S)"
        echo -e "${YELLOW}备份旧文件到: $BACKUP_PATH${NC}"
        sudo cp -r "$NGINX_PATH" "$BACKUP_PATH"
    fi
    
    # 复制文件
    echo -e "${GREEN}复制文件到: $NGINX_PATH${NC}"
    sudo cp -r out/* "$NGINX_PATH/"
    
    # 设置权限
    echo -e "${GREEN}设置文件权限...${NC}"
    sudo chown -R www-data:www-data "$NGINX_PATH"
    sudo chmod -R 755 "$NGINX_PATH"
    
    echo -e "${GREEN}部署完成！${NC}"
    echo -e "${YELLOW}请确保 Nginx 配置正确，然后运行: sudo systemctl reload nginx${NC}"
else
    echo -e "${GREEN}构建完成，文件在 out 目录中${NC}"
    echo -e "${YELLOW}手动部署: sudo cp -r out/* $NGINX_PATH/${NC}"
fi

