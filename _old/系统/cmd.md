---
layout: post
title: 系统修复命令
subtitle: chkdsk 与 sfc
date: 2021-08-18 10:47:37
categories: [系统]
description: chkdsk 与 sfc /scannow 系统修复命令及挂起修复处理。
keywords: Windows,chkdsk,sfc
tags: [系统,cmd]
---

# 磁盘与文件修复

```
chkdsk c: /f        # 检查并修复 C 盘文件系统错误（需重启执行）
chkdsk c: /r        # 定位坏扇区并恢复可读信息（更彻底，耗时长）
chkdsk c: /x        # 强制卸载卷后检查
```

# 系统文件修复

```
sfc /scannow                        # 扫描并修复受保护的系统文件
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows\   # 修复 C 盘（离线模式）
DISM /Online /Cleanup-Image /RestoreHealth   # 先修组件存储，再跑 sfc 效果更好
```

推荐顺序：DISM 修组件存储 → sfc 修系统文件，两步配合成功率最高。

# 挂起修复的解决

现象：sfc 提示"有一个系统修复处于挂起状态，需要重新启动才能完成该修复"，
重启后再次运行 sfc 仍挂起。

解决：删除 `C:\Windows\winsxs` 下的 `pending.xml` 和 `reboot.xml` 文件，
重启后再次运行 SFC 即解决问题。

# 排查思路

| 现象 | 优先动作 |
|------|----------|
| 文件莫名消失/损坏 | chkdsk /f 检查磁盘 |
| 系统文件报错、Windows 更新失败 | DISM + sfc 组合 |
| sfc 挂起 | 删 pending.xml / reboot.xml |
| 蓝屏伴随磁盘错误 | chkdsk /r 深度检查 |
