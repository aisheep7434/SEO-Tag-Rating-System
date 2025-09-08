# SEO元标签检查器

一个简单易用的SEO元标签检查工具，帮助您快速分析网页的SEO设置并获得优化建议。

## 功能特点

- 🔍 **快速检查**: 输入URL即可分析网页SEO元标签
- 📊 **智能评分**: 基于100分制的SEO评分系统
- 🎯 **详细分析**: 检查标题、描述、Canonical、Open Graph和Twitter Card
- 📱 **响应式设计**: 适配各种设备屏幕
- 👀 **实时预览**: Google搜索结果和社交媒体分享预览

## 检查项目

### 基础SEO标签
- **页面标题**: 检查长度是否在30-60字符之间
- **页面描述**: 检查长度是否在50-160字符之间  
- **Canonical URL**: 验证是否存在且格式正确

### 社交媒体标签
- **Open Graph**: 检查og:title、og:description、og:image、og:url
- **Twitter Card**: 检查twitter:card、twitter:title、twitter:description、twitter:image

## 评分标准

- 页面标题: 30%
- 页面描述: 25%
- Canonical URL: 15%
- Open Graph: 15%
- Twitter Card: 15%

## 技术栈

- **前端**: Next.js + React + Tailwind CSS
- **后端**: Next.js API Routes
- **HTML解析**: Cheerio
- **HTTP请求**: Axios

## 快速开始

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 打开浏览器访问 [http://localhost:3001](http://localhost:3001)

4. 输入要检查的网页URL，点击"检查SEO"按钮

## 使用说明

1. 在输入框中输入完整的网页URL（包含http://或https://）
2. 点击"检查SEO"按钮或按Enter键
3. 查看详细的SEO分析结果和优化建议
4. 参考Google搜索结果和社交媒体预览效果

## 项目结构

```
├── pages/
│   ├── api/
│   │   └── check-seo.js     # SEO检查API
│   ├── index.js             # 主页面
│   └── _app.js              # 应用入口
├── styles/
│   └── globals.css          # 全局样式
├── package.json
├── tailwind.config.js
└── next.config.js
```

## 注意事项

- 确保输入的URL是公开可访问的
- 某些网站可能有反爬虫机制，可能导致检查失败
- 建议在生产环境中添加错误处理和缓存机制

## 许可证

MIT License