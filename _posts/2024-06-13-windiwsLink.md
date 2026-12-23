---
layout: post
title: Windows Link
subtitle: mklink 符号链接
description: Windows mklink 创建符号链接：文件、目录、硬链接参数详解。
header-img: 
date: 2024-06-13 14:19:01
categories: [windows]
keywords: mklink,符号链接,windows,链接
tags: [符号链接]
---

# 1. MKLINK

```
C:\Users\Administrator>mklink
创建符号链接。

MKLINK [[/D] | [/H] | [/J]] Link Target

        /D      创建目录符号链接。默认为文件符号链接。
        /H      创建硬链接而非符号链接。
        /J      创建目录联接。
        Link    指定新的符号链接名称。
        Target  指定新链接引用的路径 (相对或绝对)。
```

# 2. 三种链接的区别

- `/d`：建立目录的符号链接（symbolic link）——类似 Linux 的 `ln -s`，
  新建的"快捷方式"，程序透明访问，删除原文件后链接失效
- `/j`：建立目录的软链接（联接，junction）——只能用于本地目录，
  原目录删除后联接仍指向旧路径（残影），跨卷适用
- `/h`：建立文件的硬链接（hard link）——两个名字指向同一份数据，
  删除其中一个另一个仍有效，文件级、必须同卷

# 3. 实际用例

```bat
:: node_modules 里找不到 vue 时，用联接指过去（pnpm 场景常见）
mklink /j vue H:\Work\Projects\html\py\app\demo-npm\node_modules\.pnpm\vue@3.2.37\node_modules\vue

:: 常用：给目录建别名
mklink /d D:\projects E:\Work\Projects
```

# 4. 排查

- `拒绝访问`：需管理员权限（文件链接在系统目录时）
- `当文件已存在时，无法创建该文件`：链接名已被占用，先删除
- 联接（/j）跨网络路径无效，符号链接（/d）可以指向 UNC 路径
