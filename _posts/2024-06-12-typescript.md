---
layout: post
title: typescript 问题总结
subtitle: TypeScript 问题总结
description: TypeScript 常见问题：typings 文件夹、vscode 配置、vite alias 设置。
header-img: 
date: 2024-06-12 14:51:01
categories: [前端]
keywords: typescript,typings,vscode,vite
tags: [基础,TypeScript]
---

# 1. typings 文件夹

特殊文件夹，用于存放第三方库或模块的类型定义文件，为那些没有使用 TypeScript 编写的 JavaScript 库提供类型定义。

TypeScript 2.0 之前常手动编写定义文件（`.d.ts`）为第三方库添加类型定义；
TypeScript 2.0 及以后的版本不再需要手动编写，而是通过 npm 安装所需库的 `@types` 包获取类型定义：

```bash
npm install --save-dev @types/node     # node 的类型
npm install --save-dev @types/jquery   # jquery 的类型
```

# 2. vscode

保存时自动在文件末尾插入换行（`Files: Insert Final Newline`），
解决"最后一行没回车"导致的 CI 检查失败问题，可在 settings.json 中设置。

# 3. vite alias

路径别名 `@` 指向 `src`，vite 与 tsconfig 需同时配置，否则运行时通、类型检查不通（或反之）：

```ts
// vite.config.ts
import { resolve } from 'path'; // 主要用于 alias 文件路径别名，pnpm install -D path
export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),  // 需 npm install --save-dev @types/node
    },
  },
})
```

```jsonc
// tsconfig.json
{
  "compilerOptions": {
    // ...其他配置
    "baseUrl": "./",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

# 4. 常见坑

- 只配 vite 不配 tsconfig：编辑器里 `@/xxx` 报红，运行正常
- 只配 tsconfig 不配 vite：类型检查通过，构建时报路径找不到
- 两边都配好后重启 TS server（vscode：`TypeScript: Restart TS Server`）
