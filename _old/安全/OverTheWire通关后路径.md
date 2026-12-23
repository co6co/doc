---
layout: post
title: Bandit 通关后路径
subtitle: Bandit 之后进阶路线
date: 2026-12-09 10:49:47
categories: [安全]
description: OverTheWire Bandit 通关后进阶学习路径：Natas 与实操。
keywords: OverTheWire,学习路径,安全
tags: [安全]
---
# OverTheWire 通关之后：进阶学习路径

> 前提：Bandit 34 关已通关，命令行熟练
> 本文承接《TryHackMe + OverTheWire 学习路径规划》，讲 Bandit 之后怎么走
> 全程免费：SSH 游戏用端口直连，Natas 浏览器直开，笔记就是存档

---

## 一、先选主线（三选一，或并行）

| 游戏 | 方向 | 连接方式 | 关卡 | 适合谁 |
|------|------|----------|------|--------|
| **Natas** | Web 安全 | 浏览器打开 natas0.natas.labs.overthewire.org | 0–34 | 想走 Web 渗透 |
| **Krypton** | 密码学 | `ssh krypton0@krypton.labs.overthewire.org -p 2231` | 0–6 | 对加密好奇，休闲线 |
| **Leviathan → Narnia** | 二进制 / 提权 | `ssh leviathan0@... -p 2223` / `ssh narnia0@... -p 2226` | 8 / 10 关 | 想碰底层、漏洞研究 |

- Natas 和 Krypton 难度低，可与 THM 主线并行刷
- Leviathan 起进入二进制世界，建议专注一条线打，别三线齐开

---

## 二、各游戏详解

### Natas（Web 安全，浏览器直玩）
- 无需 SSH，每关网页直接给一个密码，答对进下一关
- 内容递进：查看源码 → 命令注入 → SQL 注入 → 认证绕过 → 文件上传 → XSS → CSRF → 反弹 shell
- **与 THM 主线呼应**：Complete Beginner 的 Level 4（Web）期间同步刷，两边互相印证
- 通关后接本地靶场：DVWA / Juice Shop

### Krypton（密码学，7 关）
- 古典密码：Caesar 移位、列置换、维吉尼亚、仿射密码等
- 纯逻辑题，适合碎片时间，不烧脑但涨知识
- 通关意义：CTF 的 Crypto 分类热身，之后直接刷 CTF 里的现代密码题（RSA 等）

### Leviathan（setuid 提权，8 关）
- 核心玩法：找到 setuid-root 的二进制，借它执行任意命令提权
- 不需要会编程，但要会读二进制行为（`strings`、`objdump`）
- **与 THM 直接对应**：Linux PrivEsc / Privilege Escalation 房间讲的就是同一套东西

### Narnia（二进制入门，10 关）
- 提供源码 + 编译好的二进制，考察栈溢出、格式化字符串等
- 建议先补一点 C 基础：指针、数组、栈帧概念
- 与 THM 的 Linux PrivEsc Arena 呼应

---

## 三、二进制进阶线（可选，难度陡增）

Leviathan / Narnia 通关且有兴趣再进，别跳级：

| 游戏 | 端口 | 关卡 | 内容 |
|------|------|------|------|
| Behemoth | 2221 | 0–8 | 缓冲区溢出、竞态条件 |
| Utumno | 2227 | 0–8 | 更难的二进制利用 |
| Maze | 2225 | 0–9 | 利用 + gdb 逆向 |
| Vortex | — | 长线 | 混合：socket 编程到利用 |

**前置技能**：C 基础、gdb、x86 汇编入门（边刷边补即可）
**价值**：这条线通向漏洞研究 / 二进制方向，技能稀缺、薪资高，但周期长，别急。

---

## 四、通关后的去向（与 THM 主线汇合）

1. **本地靶场**：DVWA、Juice Shop（Web）；Metasploitable（综合）
2. **CTF 比赛**：picoCTF → CTFtime 上的 easy 赛事 → 组队参赛
3. **转 Hack The Box**：从 guided 机器过渡到无引导机器
4. **证书路线**：eJPT（入门）→ OSCP（行业硬通货）
5. **与 THM 阶段 4 汇合**：Pickle Rick 等 CTF 机器检验综合能力

---

## 五、刷题纪律（沿用 Bandit 习惯）

- 笔记照旧：命令 + 为什么有效；OverTheWire 不保存进度，密码全靠笔记
- 卡 30 分钟搜"概念"，不搜"第几关答案"
- 二进制线卡住很正常，gdb 是必修课，objdump + gdb 三件套先练熟
- 遵守平台规则：不在公开场合发布关卡密码

---

## 六、检验标准

满足即可进入下一阶段：

- [ ] Natas 通关：能不看攻略解释清每一关的漏洞原理
- [ ] Leviathan / Narnia 通关：能独立分析一个简单二进制的溢出点
- [ ] 达到 THM 阶段的进阶标准 → 转 Hack The Box / 备考 eJPT
