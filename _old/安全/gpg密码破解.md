---
layout: post
title: GPG 密码破解
subtitle: gpg2john 破解 GPG
date: 2023-04-10 10:01:11
categories: [安全]
description: GPG 密码破解：gpg2john 提取 secring.gpg 哈希后用 JTR 破解。
keywords: GPG,gpg2john,破解
tags: [安全, gpg密码破解]
---

GPG 密码破解

# gpg2john

gpg2john 把 GPG 私钥文件转成 John the Ripper 能识别的哈希格式：

1. 在密钥库中找到密钥文件 `secring.gpg`（老版本 GnuPG 的私钥环）
2. gpg2john 把它转换成 john 能理解的 hash 值

```
gpg2john ~/secring.gpg > hash
```

3. 使用 John the Ripper 破解

```
john hash                    # 尝试默认弱密码组合
john --wordlist=wordlist.txt hash   # 使用字典
john --show hash             # 查看已破解结果
```

# 流程说明

```
secring.gpg（GPG 私钥，密码保护）
    ↓ gpg2john 转换
hash 文件（JTR 格式）
    ↓ john 字典/掩码破解
明文密码 → 解开私钥 → 解密所有用该私钥加密的文件
```

# 注意

- 只对**自己的密钥**或**授权测试**使用，未授权破解他人密钥违法
- GPG 私钥密码通常较强，弱字典破解成功率低，耗时可能很长
- 新版 GnuPG 密钥在 `~/.gnupg/private-keys-v1.d/`，文件名即 keygrip
