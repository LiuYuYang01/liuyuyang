## 1. 架构设计
```mermaid
flowchart TB
  A["Next.js 页面层"] --> B["首页组件层"]
  B --> C["动效层：GSAP / ScrollTrigger"]
  B --> D["样式层：TailwindCSS 4 / 全局样式"]
  B --> E["图标层：react-icons"]
  C --> F["滚动触发、分段 reveal、stagger、parallax"]
  D --> G["暗色主题、背景纹理、层次与响应式"]
```

## 2. 技术说明
- 前端：Next.js 16 + React 19 + TypeScript
- 样式：TailwindCSS 4 + 少量全局 CSS 动效变量
- 动效：GSAP + ScrollTrigger，用于首屏 opening animation、模块进入、stagger、reveal 与轻微视差
- 图标：react-icons
- 初始化工具：项目现有 Next.js 结构直接改造，无需新增服务

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 主页，展示个人品牌、作品、技能与联系信息 |

## 4. API 定义
- 本次重构不新增后端接口
- 页面数据仍以内置静态内容为主，必要时仅做前端展示层适配

## 5. 数据模型
- 本次重构不引入数据库或持久化数据模型
- 项目、技能、评价等内容使用静态配置数组维护
