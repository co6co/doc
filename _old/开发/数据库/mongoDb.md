---
layout: post
title: mongoDb 用户
subtitle: mongoDb 创建用户
date: 2021-12-10 17:00:12
categories: [数据库]
description: mongoDb createUser 与 db.auth 认证命令。
keywords: mongoDb,用户,认证
tags: [数据库,mongoDb]
---

# 创建用户

在 admin 库中创建拥有最高权限的 root 用户：

```javascript
// 切换到 admin 库（首次建用户必须在这里）
use admin

// 创建 root 用户：user 用户名，pwd 密码，roles 角色
db.createUser({
  user: "root",
  pwd: "root",
  roles: [{ role: "root", db: "admin" }]
})
```

# 登录认证

创建后退出再进入，需要认证才能操作：

```javascript
// 认证：db.auth(用户名, 密码)
db.auth("root", "root")
```

# 业务用户（最小权限原则）

root 只用于管理，日常应用应创建受限用户：

```javascript
use mydb

// 只读用户：只能查，不能改
db.createUser({
  user: "reader",
  pwd: "reader123",
  roles: [{ role: "read", db: "mydb" }]
})

// 读写用户：能查能改，但不能删库
db.createUser({
  user: "appuser",
  pwd: "app123",
  roles: [{ role: "readWrite", db: "mydb" }]
})
```

# 常见问题

- `auth fails`：检查是否在 admin 库执行 db.auth（认证针对的是认证库）
- 忘记 root 密码：加 `--authenticationDatabase admin` 参数后重置
- 生产环境务必关闭无认证访问（bindIp 不对公网开放 + 启用 auth）
