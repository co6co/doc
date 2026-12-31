
---
layout: post
title: "POSIX access 调用的身份差"
subtitle: access一个检查权限的系统调用
date: 2026-12-31 10:49:47
categories: [安全]
description:   。
keywords: OverTheWire,kypton,web
tags: [解密]
---

 
> **摘要**：本文围绕 C/POSIX 系统编程中的 `access` 函数与 `EACCES` 错误码展开。`access` 是用于检查文件访问权限的系统调用封装，其最关键的特性是**用 real uid 而非 euid 判断权限**；`EACCES` 则是 `<errno.h>` 中值为 13 的宏常量，表示"权限被拒绝"。文章依次讲解函数原型、mode 取值、real uid 与 euid 的身份差、常见错误码对照，并通过一次完整调用链与 strace 输出还原协作过程，最后以 OverTheWire Leviathan 的 setuid 关卡为例，剖析"身份差 + 时间差"导致的经典 TOCTOU 漏洞，并澄清若干常见误区。

---

## 一、`access`：一个检查权限的系统调用
| 名字 | 本质 | 来源 | 一句话 |
|---|---|---|---|
| `access` | **函数 / 系统调用封装** | POSIX 标准，`<unistd.h>` | 用来"检查"你有没有权限访问某个文件 |
| `EACCES` | **错误码（宏常量）** | `<errno.h>` | 表示"权限被拒绝"这个失败原因 |

它们**都不是 C++ 的"成员方法"**，也不属于某个类。它们是 C / POSIX 系统编程里的两件东西：一个是"动作"，一个是"动作失败后的结果编号"。
### 1.1 函数原型

```c
#include <unistd.h>
int access(const char *pathname, int mode);
```

- 它来自 **POSIX 标准**，由操作系统内核提供，C 库（glibc 等）做了一层封装；
- C 里包含 `<unistd.h>` 即可调用，C++ 同样能直接用——本质还是调用系统级函数，跟 `open`、`read`、`stat` 是一类东西；
- 返回值：**成功返回 `0`，失败返回 `-1`**（并设置 `errno`）。

### 1.2 mode 的取值

| 宏 | 含义 |
|---|---|
| `R_OK` | 检查**读**权限 |
| `W_OK` | 检查**写**权限 |
| `X_OK` | 检查**执行**权限 |
| `F_OK` | 只检查文件**是否存在** |

可以位或组合，例如 `access(path, R_OK | W_OK)` 同时检查读写。

### 1.3 最关键的特性：它用 `real uid`，而不是 `euid`

这是 `access` 区别于"直接 open 试一下"的核心，也是无数安全问题的源头：

> **`access()` 判断权限时，使用的是进程的真实用户 ID（real uid），而不是有效用户 ID（effective uid）。**

man 手册里明确写着这一点，设计目的是防止 setuid 程序产生"我以 root 身份运行，所以 access 也该放行"的错觉。

| UID 类型 | 含义 | setuid 程序运行时 |
|---|---|---|
| real uid | "你本来是谁" | 保持为登录用户（如 leviathan2） |
| effective uid | "你当前以谁的身份干活" | 变成文件属主（如 leviathan3） |

`open()`、`cat` 等**实际打开文件**的操作用 **euid** 判断；而 `access()` **偏偏用 real uid**。这道"身份差"，就是下一节的主角。


```
access("file", R_OK);   // 用 real uid → 可能失败（EACCES）
open("file", O_RDONLY); // 用 euid   → 可能成功
```
**同一个文件，access 说"不行"，但 open 其实"能打开"。​ 这就是本文强调的"身份差"**

---

## 二、`EACCES`：一个"权限被拒绝"的错误码

### 2.1 它的真身

```c
#include <errno.h>
#define EACCES  13   /* Permission denied */
```

- 它是 `<errno.h>` 里定义的**宏常量**，值为 13（Linux 上）；
- 属于 `errno` 体系：系统调用失败时通常返回 `-1`，同时把全局变量 `errno` 设成某个 `E*` 值；
- 名字含义：**E**rror **ACCES**s，即"访问被拒绝 / 没有权限"。

### 2.2 常见错误码对照

| 错误码 | 含义 |
|---|---|
| `EACCES` | 权限不足（Permission denied） |
| `ENOENT` | 文件 / 路径不存在 |
| `EEXIST` | 文件已存在 |
| `EFAULT` | 传了非法指针地址 |
| `EPERM` | 操作不被允许（常涉及"需要更高权限 / ptrace 被禁"） |
| `EAGAIN` / `EWOULDBLOCK` | 资源暂时不可用，**可重试**（与 EACCES 语义不同） |

> 注意区分：`EACCES`（权限问题，重试无意义）和 `EAGAIN`（临时性问题，可以重试）不是一回事。

---

## 三、两者如何协作：一次完整调用链

```
程序员写代码：        access(path, R_OK)
        │ 触发系统调用
        ▼
内核做权限检查：      用 real uid 判断能否读该文件
        │ 不能读
        ▼
系统调用返回：        -1
同时设置：            errno = EACCES
        │ strace 捕获
        ▼
终端显示：            access("4", R_OK) = -1 EACCES (Permission denied)
```

把那行 `strace` 输出逐段翻译：

| 片段 | 含义 |
|---|---|
| `access("4", R_OK)` | 调用了 access，检查文件 "4" 是否可读 |
| `= -1` | 返回 -1，表示失败 |
| `EACCES` | 失败原因编号：权限被拒绝 |
| `(Permission denied)` | 内核给出的可读文字说明 |

### 一个完整的使用范例（C）

```c
#include <unistd.h>
#include <errno.h>
#include <stdio.h>

int main(void) {
    if (access("/etc/shadow", R_OK) == 0) {
        printf("可读\n");
    } else {
        if (errno == EACCES)      printf("没权限（EACCES）\n");
        else if (errno == ENOENT) printf("文件不存在（ENOENT）\n");
        else                     printf("其他错误，errno = %d\n", errno);
    }
    return 0;
}
```

---

## 四、实战：一道"身份之差"带来的经典漏洞

在 OverTheWire Leviathan 这类 CTF 关卡里，会遇到这样的 setuid 程序：

```c
if (access(argv[1], R_OK) != 0) {      // ① 检查：用 real uid
    puts("Permission denied");
    exit(1);
}
snprintf(cmd, 511, "/bin/cat %s", argv[1]);
system(cmd);                            // ② 读取：cat 继承 euid
```

矛盾点就在 ① 和 ② 之间：

- **检查阶段**：`access` 用 real uid（你本来的身份），你可能读不了目标文件 → EACCES；
- **读取阶段**：`system("/bin/cat ...")` 以 euid（setuid 后的高权限身份）运行，cat **能**读到。

于是 exploit 思路就是——**让 access 这道门放行，再让 cat 去读真正想读的文件**。常见手法：

- **文件名带空格**：构造 `a b`，让 `access("a b")` 检查的是一个你有权读的整体文件（通过）；而 shell 把 `/bin/cat a b` 拆成 `cat a` + `cat b`，`a` 是指向密码文件的软链接，cat 带着高权限把它读出来；
- **TOCTOU 竞态 **：在 access 检查与 cat 读取之间，快速切换软链接指向，让"检查时是能读的文件、读取时是目标文件"。access 检查和读取存在时间差

> 本质：正是 `access`（用 real uid）与实际读取（用 euid）的**身份差**，加上"检查→使用"的**时间差**，构成了这类漏洞的两大成因。

---

## 五、常见误区澄清

| 误区 | 正解 |
|---|---|
| `access` 是 C++ 的方法 | 错。它是 POSIX/C 的系统调用封装函数，C 和 C++ 都能用，不属于任何类 |
| `EACCES` 是个函数 | 错。它是 `<errno.h>` 里的错误码宏，是一个整数常量 |
| setuid 程序 access 也能过 | 错。access 用 real uid，不看 euid，setuid 对它"无效" |
| 先 access 再 open 就安全 | 错。两者之间存在 TOCTOU 时间差，这种"先检查后使用"的写法本身就是反模式 |
| access 返回 -1 一定是没权限 | 不一定，要查 `errno`：可能是 EACCES、ENOENT、EFAULT 等 |

---

## 六、总结

- **`access`**：POSIX/C 提供的**函数（系统调用封装）**，用来检查文件访问权限，**用 real uid 判断**；
- **`EACCES`**：`<errno.h>` 里的**错误码宏**（值 13），表示"权限被拒绝"，是失败时 `errno` 常被设置的值；
- 它们都不是 C++ 的"方法"；
- 记住那句串起一切的话：**"检查用 real uid，干活用 euid"**——理解了这道身份差，就理解了 access 的行为，也就理解了那一整类 setuid 程序。

---

 
