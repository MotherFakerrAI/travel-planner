# 🌍 智能旅行规划助手

基于 CopilotKit 的 AI 旅行规划应用，通过自然语言交互生成个性化行程。

## 技术栈

- **框架**: Next.js 14 + TypeScript
- **UI**: Tailwind CSS
- **AI Agent**: CopilotKit
- **部署**: Vercel

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

```bash
cp .env.local.example .env.local
```

编辑 `.env.local`，填入你的 CopilotKit API Key：
```
NEXT_PUBLIC_COPILOTKIT_API_KEY=your_api_key_here
```

获取 API Key: https://cloud.copilotkit.ai

### 3. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 功能特性

- ✅ 自然语言交互规划行程
- ✅ 动态生成行程卡片
- ✅ 目的地/天数/活动管理
- ✅ 快捷建议模板
- 🔄 外部 API 集成（地图/酒店/景点）- TODO
- 🔄 行程导出分享 - TODO

## 项目结构

```
travel-planner/
├── app/
│   └── page.tsx          # 主页面（CopilotKit  Provider）
├── components/
│   └── TravelPlannerChat.tsx  # 旅行规划聊天组件
├── .env.local.example    # 环境变量模板
└── README.md
```

## 下一步开发计划

1. **集成 CopilotKit Backend** - 连接真实的 AI Agent
2. **外部 API 集成** - Google Maps, Booking.com, TripAdvisor
3. **行程可视化** - 地图展示、时间线视图
4. **导出分享** - PDF 导出、社交媒体分享

## 相关资源

- [CopilotKit 文档](https://docs.copilotkit.ai)
- [Copilot Cloud](https://cloud.copilotkit.ai)
- [Next.js 文档](https://nextjs.org/docs)

---

Made with ❤️ by MotherFaker Studio
