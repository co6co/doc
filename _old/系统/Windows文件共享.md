---
layout: post
title: Windows 文件共享
subtitle: 共享服务配置
date: 2022-07-06 17:44:28
categories: [系统]
description: Windows 文件共享相关服务与来宾登录启用方法。
keywords: Windows,共享,SMB
tags: [系统,Windows文件共享]
---

# 1. 相关服务

Windows 文件共享（SMB）依赖以下服务，全部需为"正在运行 + 手动/自动"：

```
Server                          # SMB 服务端（被共享方核心服务）
Workstation                     # SMB 客户端（访问共享方）
Computer Browser                # 网络上共享列表浏览
Dhcp Client
Remote Procedure Call          # RPC，共享依赖
Remote Procedure Call (RPC) Locator
DNS Client
Function Discovery Resource Publication
UPnP Device Host
SSDP Discovery
TCP/IP NetBIOSHelper
```

服务管理：`services.msc` 逐个确认，或命令行：

```
sc config LanmanServer start= auto
net start LanmanServer
```

# 2. gpedit.msc

Win10/11 家庭版默认禁用来宾登录，访问旧 NAS/群晖共享会报"无法访问"：

```
计算机配置 → 管理模板 → 网络 → Lanman 工作站
→ 右侧 "启用不安全的来宾登录" 改为 "已启用"
```

重启 Workstation 服务生效：`net stop workstation && net start workstation`

# 3. 完整排查顺序

1. 确认 Server/Workstation 服务运行
2. 确认网络类型为"专用网络"（公用网络默认禁止 SMB 发现）
3. 访问 \\IP\share 若弹凭据窗：检查来宾登录策略
4. 仍失败：检查防火墙 SMB 入站规则（文件和打印机共享）
5. NAS 侧：确认 SMB 协议版本兼容（群晖建议启用 SMB2/3）
