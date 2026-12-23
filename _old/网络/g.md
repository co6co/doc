---
layout: post
title: 搜索语法
subtitle: 搜索排除与同义词
date: 2022-11-07 09:51:14
categories: [网络]
description: 搜索语法：排除、OR、同义词、site 与占位符。
keywords: 搜索,语法,google
tags: [网络, g]
---

# 搜索语法

1. 排除 【xxxx -yyyy】 — 结果含 xxxx 但不含 yyyy
2. 或者 【xxxx OR YYYY】 — 任一关键词命中
3. 同义词 【xxxx ~yyyy】 — ~ 后自动扩展同义词
4. 站内 【site:baidu.com keys】 — 限定站点搜索
5. 占位符 【site:*.baidu.com keys】 — 通配符匹配子域
6. 数值之间 【key1 key2 minister 1.. 9999】 — 数值区间（Google 专用）
7. 网页标题 【intitle:后台登陆】 — 标题含关键词
8. 相关网站 【related:baidu.com】 — 同类站点推荐

# 常用组合

```
# 找某站的登录页
site:example.com intitle:登录

# 找某站泄露的备份文件
site:example.com filetype:sql

# 排除干扰结果
linux 教程 -培训 -广告
```

# 平台差异

| 语法 | Google | Bing | 百度 |
|------|--------|------|------|
| `-` 排除 | 支持 | 支持 | 支持 |
| `site:` | 支持 | 支持 | 支持 |
| `filetype:` | 支持 | 支持 | 支持 |
| `..` 数值区间 | 支持 | 不支持 | 不支持 |
| `~` 同义词 | 支持 | 支持 | 不支持 |

百度对高级语法支持较弱，信息收集建议以 Google/Bing 为主。
