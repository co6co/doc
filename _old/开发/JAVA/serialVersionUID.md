---
layout: post
title: serialVersionUID
subtitle: 序列化版本控制
date: 2021-09-27 09:24:06
categories: [JAVA]
description: serialVersionUID 序列化版本控制的作用与自动生成规则。
keywords: Java,序列化,serialVersionUID
tags: [JAVA,serialVersionUID]
---

# 类中的版本控件

实现过 Serializable 接口，但没有显式声明 `serialVersionUID` 时会收到警告：

```
does not declare a static final serialVersionUID field of type long
```

未显式声明 serialVersionUID，JVM 将根据 Serializable 类的各个方面
（类名、字段名与类型等）自动计算一个版本号。

# 为什么必须显式声明

自动生成的版本号依赖类的结构细节：

- 加一个字段、改一个字段名 → 自动版本号变化
- 反序列化旧数据时版本不匹配 → `InvalidClassException`
- RMI、缓存、消息队列等跨进程场景必然踩坑

显式声明后，版本号由你掌控：

```java
public class User implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    // 新增字段后旧数据仍可正常反序列化（新字段为 null）
}
```

# 演进策略

| 场景 | 版本号处理 |
|------|-----------|
| 新增字段 | 保持版本号不变，旧数据反序列化新字段为 null |
| 删除字段 | 保持版本号不变，忽略多余数据 |
| 修改字段类型 | 必须升版本号（结构不兼容） |

# IDE 生成

- IntelliJ IDEA：`Alt+Insert` → serialVersionUID
- Eclipse：警告上悬停 → "Add default serialVersionUID"
- 团队约定：统一用 `1L` 或按日期编号（如 20210927L）
