---
layout: post
title: IDEA 常用设置
subtitle: IntelliJ IDEA 配置
date: 2021-12-30 14:06:55
categories: [JAVA]
description: IntelliJ IDEA 常用设置：Lombok 插件与配置导出。
keywords: IDEA,IntelliJ,设置
tags: [JAVA,idea_setting]
---

# 1. 常用设置

## 1.1 插件

```
Lombok                        // 自动生成 getter/setter/toString，省去样板代码
string manipulation           // 格式化字符串，批量编辑文本
Free Mybatis plugin           // mapper 接口与 XML 互相导航跳转
```

其他高频插件：

- **MyBatisX**：mybatis-plus 增强，Mapper 与 XML 双向跳转
- **Translation**：选中变量/类名一键翻译多国语言文档
- **Grep Console**：控制台输出高亮分级，快速定位错误日志
- **Maven Helper**：依赖冲突分析与快速排除

## 1.2 配置

[settings.zip](./idea.settings.zip)

导出方式：`File → Manage IDE Settings → Export Settings`，勾选需要的配置项，
产出的 zip 可直接发给同事导入，统一团队开发环境。

# 2. 实用快捷设置

| 设置项 | 推荐值 | 说明 |
|--------|--------|------|
| `Reopen last project on startup` | 勾选 | 启动自动恢复上次项目 |
| `Add unambiguous imports on the fly` | 勾选 | 智能补全 import |
| `Optimize imports on the fly` | 勾选 | 自动清理无用 import |
| `Line numbers` | 显示 | 便于沟通定位代码行 |
| `Soft-wrapped` | 关闭 | 长行换行会干扰阅读 |
