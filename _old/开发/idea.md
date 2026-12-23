---
layout: post
title: IDEA 项目设置
subtitle: IDEA 启动设置
date: 2023-03-06 16:32:35
categories: [开发]
description: IntelliJ IDEA 项目启动与自动导入设置。
keywords: IDEA,设置,项目
tags: [开发,idea]
---

1. 项目启动设置

```
Appearance && Behavior → System Settings → 右边
→ Reopen last project on startup（启动时恢复上次项目）
```

2. 自动导入类

```
Settings → Editor → General → Auto Import
勾选 Add unambiguous imports on the fly
勾选 Optimize imports on the fly
```

- **Add unambiguous imports on the fly**：快速添加明确的导入
  （输入类名自动补 import，只有一个候选时才自动加）
- **Optimize imports on the fly**：快速优化导入
  （自动删除无用 import，保持代码整洁）

# 其他高频设置

| 设置项 | 路径 | 推荐 |
|--------|------|------|
| 显示行号 | View → Active Editor → Show Line Numbers | 开 |
| 代码自动补全 | Editor → General → Code Completion | 基础即可，够用 |
| 字体 | File → Settings → Editor → Font | Consolas 14 |
| 保存时格式化 | Actions on Save → Format source code | 配合团队统一 |
| 快速还原 | Ctrl+Z 之外，Local History 可回退任意时间点 | 右键目录 → Local History |

# 团队统一

个人配置差异是"代码风格不一致"的一大来源，建议：
settings 导出为 zip 入库（.idea 排除个人配置），或统一用 EditorConfig。
