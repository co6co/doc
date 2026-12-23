---
layout: post
title: TryHackMe 学习路径
subtitle: THM 学习路径规划
date: 2026-12-09 10:49:47
categories: [安全]
description: TryHackMe + OverTheWire 零基础学习路径规划。
keywords: TryHackMe,学习路径,Kali
tags: [安全]
---
# TryHackMe + OverTheWire 学习路径规划

> 适用对象：零基础 / 刚接触 Kali 的新手
> 主线：**Pre Security → Complete Beginner → Jr Penetration Tester**
> 并行轨道：**OverTheWire Bandit**（练命令行手感，与主线同步推进）
> 节奏：每天 1–1.5 小时，总计约 4–6 个月
> 费用：THM 免费房间 + OverTheWire 全程免费，足够走完整个路径；THM Premium 为进阶选项

---

## 总览

| 阶段 | 内容 | 时长 | 产出 |
|------|------|------|------|
| 0 准备 | 注册、熟悉平台 | 第 1 周 | 账号 + 平台手感 |
| 1 基础 | Pre Security 路径 | 第 2–4 周 | 网络 / Linux / Web 全景认知 |
| 2 入门 | Complete Beginner（工具 + Web） | 第 5–10 周 | 四大核心工具 + Web 漏洞 |
| 3 进阶 | Jr Penetration Tester | 第 11–20 周 | 提权、内网、Windows |
| 4 实战 | CTF 刷题 + 定方向 | 第 21 周起 | 独立解题能力 |

> 并行轨道：OverTheWire Bandit 从第 2 周开刷，与阶段 1–2 同步，预计 6–8 周通关 34 关。

---

## 阶段 0：准备（第 1 周）

- 注册账号（浏览器直接用，无需安装任何东西）
- 完成 `Tutorial` 和 `How to use TryHackMe` 两个房间
- 搞懂平台三件套：**Rooms**（单关卡）、**Learning Paths**（官方串联路径）、**CTF 机器**（综合靶机）
- 暂时不用装 Kali —— THM 的机器都在浏览器里跑，先把概念学明白再配环境

---

## 阶段 1：Pre Security 路径（第 2–4 周，约 30–40 小时）

按官方推荐顺序：

1. **Intro to Offensive Security** —— 合法渗透测试是什么
2. **Intro to Defensive Security** —— 蓝队视角对照
3. **What is Networking?** —— 网络基础
4. **Linux Fundamentals Part 1** —— 命令行基础（后面每一步都靠它）
5. **Careers in Cyber** —— 了解各岗位，决定方向

可选补充：`SOC Fundamentals`、`Red Team Fundamentals`（看兴趣选读）

**阶段目标**：建立全景认知 + 命令行不怵。检验：能不看笔记完成 Linux Fundamentals。同步开刷 OverTheWire Bandit（见下方并行轨道）。

---

## 并行轨道：OverTheWire Bandit（第 2–8 周）

THM 教概念，OverTheWire 练手感，两边内容互为印证。Bandit 是必做主线，34 关全程免费，Windows 自带 SSH 客户端即可开玩，无需装任何东西。

### 开局
```bash
ssh bandit0@bandit.labs.overthewire.org -p 2220
# 用户名、密码都是 bandit0
```

### 34 关技能分布
- 0–4：读奇怪命名的文件、隐藏文件、引号
- 4–7：按属性找文件（`find`、`file`）
- 7–13：文本处理 + 编码（`grep`、`base64`、ROT13、层层解压）
- 13–17：SSH 密钥登录、`nc` 连本地端口、TLS、端口范围扫描
- 17–21：`diff`、setuid 二进制、监听端口
- 21–25：cron、shell 脚本、PIN 爆破
- 27–33：受限 shell 逃逸（`man` 作弊）、git

### 玩法纪律（与 THM 的 guided hints 不同，必须遵守）
1. 每关先自己试 15–30 分钟，卡住搜"概念"而不是搜"第几关密码"
2. 每个命令先 `man` 看文档
3. **每过一关记一行笔记**：命令 + 为什么有效。平台不保存进度，密码丢了只能重来
4. 别急着看 writeup，能独立解出来才算过

### 两个公认卡点
- 第 12 关：hexdump + 层层解压，每步跑 `file` 看类型再改名
- 第 16 关：端口范围扫描，需要 `nmap` 或循环扫端口
卡这两关很正常，撑过去收获很大。

### Bandit 通关后选线
- **Web**：Natas（浏览器里玩，35 关，服务端漏洞循序渐进）
- **密码学**：Krypton（古典密码，7 关，轻松）
- **二进制/提权**：Leviathan → Narnia → Behemoth / Utumno / Maze（难度陡增，不着急）

---

## 阶段 2：Complete Beginner（第 5–10 周）

按 THM 官方免费路径 Level 1–4 推进：

### Level 1 · Getting Started（补基础）
- Linux Fundamentals Part 2 / 3（如需要）
- Search Skills —— 卡住时怎么找资料，极其有用
- Security Awareness —— 人的因素

### Level 2 · Tooling（核心工具，重点！）
- **Nmap: Live Host Discovery** —— 找活的主机，每个房间都会用到
- **Metasploit: Introduction** —— 漏洞利用框架
- **Burp Suite: Repeater** —— Web 抓包改包
- **Hydra** —— 登录爆破
- **Introduction to OWASP ZAP** —— Burp 的免费替代
- **Linux PrivEsc** —— 第一次真正提权

### Level 3 · Crypto and Hashes
- Crack the Hash —— 哈希破解
- Encryption, Crypto 101

### Level 4 · Web（最长的部分，现实攻击面最大）
- Web Application Basics / How Websites Work
- **SQL Injection**（Web 方向必会）
- HTTP in Detail / DNS in Detail
- **OWASP Juice Shop**（本地靶场综合练习）
- Bypass / Disable Functions（代码执行绕过）

**阶段目标**：四大工具（Nmap、Metasploit、Burp、Hydra）熟练 + 能打穿简单 Web 靶场。并行：Bandit 继续刷，Web 基础扎实后可开 Natas。

---

## 阶段 3：Jr Penetration Tester（第 11–20 周）

### Level 5 · Reverse Engineering（了解即可）
- Windows Reversing Intro、Basic Malware RE（兴趣方向再深入）

### Level 6 · Networking（深入）
- Network Services / Network Services 2
- Passive & Active Reconnaissance
- Sakura Room（OSINT 实战，非常好玩）

### Level 7 · Privilege Escalation（本阶段重点！）
- Linux Privilege Escalation / Linux PrivEsc Arena
- Windows PrivEsc / Windows PrivEsc Arena
- Sudo 相关专题

### Level 9 · Windows（部分房间免费）
- Blue（BloodHound 入门）
- Attacktive Directory（AD 基础）
- Windows Fundamentals 2

**阶段目标**：拿到低权限 shell 能提权到 root/system，理解 AD 环境。

---

## 阶段 4：CTF 实战 + 定方向（第 21 周起）

### CTF 练习（按难度递进）
1. **Pickle Rick**（入门 CTF，半小时，必做）
2. Break Out / The Cage / Lian Yu（easy 机器）
3. 每月 2–3 台 easy CTF，不看攻略独立完成

### 选择方向深入
- **Web**：Juice Shop → DVWA → 真实漏洞复现
- **内网/AD**：Attacktive Directory 系列 → AD 域渗透
- **二进制/逆向**：Reverse Engineering 专题
- **防守/SOC**：SOC Level 1 路径

### 进阶选项
- 购买 Premium 解锁全部房间
- 转 Hack The Box（无引导机器，检验真实水平）
- 备考 eJPT / OSCP

---

## 学习方法（比路径本身更重要）

1. **每天打卡**：30 分钟 × 每天 远胜 5 小时 × 每周。streak 是你的监督机制
2. **每个房间做笔记**：记命令 + 记"为什么这么做"，不复述界面。Bandit 的进度全靠笔记，别偷懒
3. **卡住的顺序**：先自己查（Search Skills 教的搜法）→ 再看官方 writeup → 最后看别人思路对比
4. **辅助视频**：John Hammond（THM 房间全流程讲解）、NetworkChuck（入门友好）
5. **完成即复盘**：做完一个房间，花 10 分钟写 writeup，哪怕只有三行

## 进阶检验标准

满足以下三条就可以进入下一阶段 / 转 Hack The Box：

- [ ] 能不看 guided hints 完成 rooms
- [ ] 能向别人解释每一步为什么这么做
- [ ] 每周稳定投入 5 小时以上
