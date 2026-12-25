---
layout: post
title: CAP_LINUX_IMMUTABLE 完全解读
header-img: 
date: 2026-12-25 10:15:01
modify: 2026-12-25 10:15:01
categories: [安全]
subtitle: CAP_LINUX_IMMUTABLE 完全解读：那张能“锁住 root”的内核能力卡
description: 一句话理解：它是 Linux capability 机制里的一项细粒度特权，**专门控制“谁能修改文件的不可变（i）和只追加（a）属性”**。理解了它，你就理解了为什么 `chattr +i` 连 root 都能锁住，也理解了容器里的“假 root”为什么解不开这个锁。
keywords: 能力,权限
tags: [安全]
---

# CAP_LINUX_IMMUTABLE 完全解读：那张能“锁住 root”的内核能力卡

> 一句话理解：它是 Linux capability 机制里的一项细粒度特权，**专门控制“谁能修改文件的不可变（i）和只追加（a）属性”**。理解了它，你就理解了为什么 `chattr +i` 连 root 都能锁住，也理解了容器里的“假 root”为什么解不开这个锁。

---

## 一、它到底是什么

Linux 传统上用“UID 0 = root = 全能”来做特权判断，粗粒度且危险。capability 机制把 root 的超级权限**拆成了几十项独立的小能力**，每一项对应一类特权操作，`CAP_LINUX_IMMUTABLE` 就是其中之一（能力编号 9）。

它的职责极其单一，只管一件事：

> **允许进程修改文件的 `S_IMMUTABLE`（ immutable ）和 `S_APPEND`（ append-only ）这两个 inode 标志位。**

这两个标志位正是你用 `chattr +i` / `chattr +a` 设置的东西。除此之外，这项能力**什么都干不了**——不能改权限、不能改所有者、不能挂载、不能杀进程，那些各归其它 capability 管。

---

## 二、为什么它如此特殊：能“锁住 root”

这是它最出名、也最反直觉的地方。

正常情况下，immutable 文件**谁都动不了**——不能改、不能删、不能重命名、不能建硬链接，连 root 也不行。那 root 平时为什么能 `chattr +i` 又能 `chattr -i`？

**答案就是这张卡。** root 之所以能解锁，不是因为“它是 root”，而是因为 **root 进程默认自带 `CAP_LINUX_IMMUTABLE`**。内核对 immutable/append-only 的检查是**单独走这项能力**的，不走传统的“UID 0 通杀”逻辑，也不走 `CAP_DAC_OVERRIDE`（绕过读写权限那张卡）。

后果就是：

- **把这张卡从 root 身上摘掉，root 自己也解不开 immutable 文件。**
- 哪怕你有 `CAP_DAC_OVERRIDE`（能无视一切读写权限），没有这张卡照样改不了 immutable 标志。
- 这正是 immutable 能作为“防篡改底线”的底层依据——它不信任“root 身份”，只认“这张能力卡”。

---

## 三、它和 root、CAP_SYS_ADMIN 的关系（三大误区）

**误区 1：root 就等于有这项能力**
root 默认带着它，但 capability 的设计初衷就是把 root 大权拆开。一个进程可以“是 root 却没这张卡”，也可以“不是 root 却有这张卡”。身份和能力是两回事。

**误区 2：它属于 CAP_SYS_ADMIN**
`CAP_SYS_ADMIN` 是个“大杂烩”管理员能力（挂载、配额、syslog、改主机名……一大堆），历史上常被误以为能干一切。但 `CAP_LINUX_IMMUTABLE` 是**独立的一项**（编号 9 vs 21），内核刻意没把它塞进 `CAP_SYS_ADMIN`，因为它语义独立，属于文件系统特权集合的一部分。

**误区 3：有 DAC 覆盖就能绕过**
不能。内核对 immutable 的检查专门走 `CAP_LINUX_IMMUTABLE`，`CAP_DAC_OVERRIDE` 在这里无效。这正是它能锁住 root 的机制保障。

---

## 四、怎么查看它

**看某个进程有没有这张卡：**
```bash
cat /proc/<PID>/status | grep -i cap
# 解码 CapEff 那一长串十六进制
capsh --decode=$(awk '/CapEff/{print $2}' /proc/<PID>/status)
```

**看某个可执行文件被赋予了哪些能力：**
```bash
getcap /usr/bin/chattr
getcap -r /usr/bin 2>/dev/null
```

正常情况下 `chattr` 本身不设文件能力位，它是靠“调用者是 root”拿到这张卡的。

---

## 五、怎么给它：四种授予方式

capability 挂在**进程**上，不直接挂在**用户**上。所谓“给用户加能力”，都是通过各种机制让该用户运行的进程拿到它：

**① 给可执行文件加能力（最常用）**
```bash
sudo setcap cap_linux_immutable+ep /usr/bin/chattr   # 谨慎：等于对所有用户放开
getcap /usr/bin/chattr
sudo setcap -r /usr/bin/chattr                        # 移除
```
更安全的做法是给一个**专用小程序/脚本**加能力，而非直接给 `chattr`。

**② PAM 按用户登录授予（真正的“按用户”）**
在 `/etc/security/capability.conf` 写 `cap_linux_immutable alice`，并在 `/etc/pam.d/` 对应服务最前面加 `auth optional pam_cap.so`（须在 `pam_rootok` 之前），重新登录后生效。

**③ capsh 临时运行一条命令（一次性、最安全）**
```bash
sudo capsh --caps="cap_linux_immutable+eip" --user=alice -- -c 'chattr +i file'
```

**④ systemd 服务声明（针对守护进程）**
```ini
[Service]
User=app
AmbientCapabilities=CAP_LINUX_IMMUTABLE
CapabilityBoundingSet=CAP_LINUX_IMMUTABLE
```

---

## 六、怎么去掉它

| 场景 | 做法 |
|------|------|
| 文件能力 | `sudo setcap -r /path/to/binary` |
| PAM 按用户 | 从 `capability.conf` 删掉该行，或写 `!cap_linux_immutable 用户` 从边界集丢弃 |
| systemd 服务 | 从 `AmbientCapabilities=` 移除，或用 `CapabilityBoundingSet=` 排除 |
| 运行中进程 | 进程可主动丢弃自己的能力；外部一般需重启进程带新配置 |

**典型“去除”案例**——容器：Docker 等默认会**丢弃** `CAP_LINUX_IMMUTABLE`，所以容器里即使 `whoami` 显示 root，`chattr +i` 也会报 `Operation not permitted`。这是“容器里的 root 不是真 root”的经典体现，也常被用作容器逃逸检测与加固的判断点。

---

## 七、它的实际价值与安全意义

- **防篡改底线**：给关键配置、审计日志、二进制文件设 `+i`，即使攻击者拿到 root，也改不动——除非他也拿到了 `CAP_LINUX_IMMUTABLE`。
- **日志可信**：配合 `+a`（只追加），保证日志只能增不能删改，满足审计合规。
- **容器加固**：默认丢弃此能力，缩小容器内“root”的实际权限；反之，若给容器加上它，等于让容器内可以锁文件，需谨慎评估。
- **双刃剑**：权限太强——给了就等于允许改不可变标志，可能影响日志轮转、软件安装；不给又让某些运维脚本失效。生产环境应**按需临时提权，用完即收**，遵循最小权限原则。

---

## 八、一图记忆

```
文件权限 rwx        → 决定“谁能读写执行”
chattr 的 i / a     → 决定“文件有什么脾气”（不能改 / 只能追加）
CAP_LINUX_IMMUTABLE → 决定“谁能改这个脾气”的那张内核能力卡

root 默认带这张卡      → 所以你能 chattr +i / -i
容器默认丢这张卡       → 所以容器里的“root”反而不行
摘掉 root 的这张卡     → 连 root 自己也解不开 immutable
```

---

**核心结论**：`CAP_LINUX_IMMUTABLE` 是 immutable 机制“能锁住 root”的唯一底层支点。它把“修改不可变标志”这项特权从“root 全能”里独立出来，让系统可以用最小权限的方式，为关键文件筑起一道连 root 都绕不过的防线。理解它，是理解 Linux capability 与容器安全边界的一把钥匙。

 