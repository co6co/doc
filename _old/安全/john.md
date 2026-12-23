---
layout: post
title: John the Ripper
subtitle: JTR 破解命令
date: 2023-07-18 14:35:34
categories: [安全]
description: John The Ripper 简介与通用破解命令。
keywords: john,JTR,破解
tags: [安全, john]
---
# 简介

[John The Ripper](https://www.openwall.com/john/)

# 命令

## 通用方法

```
$ echo -n "password" | md5sum
# john --wordlist=dict.txt --format=md5 hashes.txt

//暴力
# john --incremental hashes.txt    #尝试所有可能的密码组合的攻击方法

//规则
//应用一些规则来生成可能的密码组合
# john --wordlist=dict.txt --rule=all hashes.txt #则来生成密码组合，并尝试破解哈希值
```

## linux pass 转 hash

```
unshadow /etc/passwd /etc/shadow > hashfile
```
