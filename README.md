# CCCode Official Website

CCCode 官方网站 — AI技术服务平台

🌐 **[www.cccode.com.cn](https://www.cccode.com.cn)**

## 简介

CCCode 官网首页，展示平台产品与服务，提供 AI 工具安装服务和 API 开放平台的入口导航。

## 产品服务

| 产品 | 地址 | 说明 |
|------|------|------|
| AI工具安装服务 | [ai.cccode.com.cn](https://ai.cccode.com.cn) | Claude Code、Codex、OpenClaw 等 AI 工具的专业安装与配置 |
| API开放平台 | [api.cccode.com.cn](https://api.cccode.com.cn) | 兼容 OpenAI 格式的 API 接口服务，多模型支持 |

## 技术栈

- **框架：** Next.js 16 + React 19
- **样式：** Tailwind CSS 4
- **语言：** TypeScript
- **部署：** Docker + Cloudflare Tunnel

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器 (端口 3002)
npm run dev
```

访问 [http://localhost:3002](http://localhost:3002)

## Docker 部署

```bash
# 构建并启动
docker-compose up -d --build

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## 快速部署

```bash
./deploy.sh
```

## 项目结构

```
www-portal/
├── src/
│   ├── app/
│   │   ├── globals.css      # 全局样式
│   │   ├── layout.tsx       # 根布局
│   │   └── page.tsx         # 首页
│   └── components/
│       ├── Navbar.tsx       # 导航栏
│       └── Footer.tsx       # 页脚
├── public/
│   ├── robots.txt           # 爬虫配置
│   └── sitemap.xml          # 站点地图
├── Dockerfile               # Docker 构建配置
├── docker-compose.yml       # Docker Compose 配置
└── deploy.sh                # 部署脚本
```

## Cloudflare Tunnel

域名通过 Cloudflare Tunnel 转发：

| 域名 | 本地端口 |
|------|----------|
| www.cccode.com.cn | 3002 |
| cccode.com.cn | 3002 |
| ai.cccode.com.cn | 3000 |
| api.cccode.com.cn | 3001 |

## License

MIT
