# WMS 仓库管理系统

基于 React + TypeScript + Vite 搭建的仓库管理系统前端，使用 Ant Design 组件库与 React Router 实现后台管理界面。

## 技术栈

- React 19
- TypeScript
- Vite 8
- Ant Design 6
- React Router 8
- Oxlint

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 本地预览构建产物
npm run preview

# 代码检查
npm run lint
```

## 功能页面

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 首页 | 系统首页 |
| `/sku` | SKU 管理 | SKU 列表、按编码搜索、库存状态展示（模拟数据） |
| `/warehouse` | 仓库管理 | 仓库管理页面 |
| `*` | 404 | 页面不存在提示 |

## 目录结构

```
src/
├── layouts/
│   └── AdminLayout.tsx  # 后台整体布局（侧边菜单 + 头部 + 内容区）
├── pages/
│   ├── Home.tsx         # 首页
│   ├── Sku.tsx          # SKU 管理
│   └── Warehouse.tsx    # 仓库管理
├── App.tsx              # 路由配置
├── main.tsx             # 应用入口
└── index.css            # 全局样式
```

## 说明

目前 SKU 管理使用的是本地模拟数据，仓库管理等页面仍为占位实现，后续可接入真实接口并逐步完善。
