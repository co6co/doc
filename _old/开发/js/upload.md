---
layout: post
title: FormData 上传
subtitle: FormData 与 Payload
date: 2022-12-05 17:03:24
categories: [js]
description: FormData 与 request payload 格式区别与文件上传场景。
keywords: FormData,上传,Content-Type
tags: [js,upload]
---

# FormData 和 Payload

FormData 和 Payload 是浏览器传输给接口的两种格式，通过 Content-Type 区分：

```
application/x-www-form-urlencoded  (default) --> formdata
application/json 或 multipart/form-data --> request payload
```

# 两种格式的区别

- **application/x-www-form-urlencoded**：键值对序列化，`a=1&b=2`，
  只能传文本，不支持文件，是表单默认格式
- **multipart/form-data**：boundary 分隔的混合格式，文本和文件都能传，
  上传文件必须用它（Firefox/Chrome 表单带 file 输入框时自动使用）
- **application/json**：请求体是 JSON 文本，前后端分离项目的主流格式

# fetch 使用示例

```javascript
// 文本键值对（x-www-form-urlencoded）
const fd = new URLSearchParams();
fd.append('username', 'admin');
fetch('/login', { method: 'POST', body: fd });

// 文件上传（multipart/form-data，FormData 自动设置 boundary）
const form = new FormData();
form.append('file', fileInput.files[0]);
form.append('desc', '截图');
fetch('/upload', { method: 'POST', body: form });
// 注意：不要手动设置 Content-Type，让浏览器自动带 boundary
```

# 服务端对照

| 前端格式 | Express 取值 | Spring 取值 |
|----------|--------------|-------------|
| x-www-form-urlencoded | `req.body`（extended） | `@RequestParam` |
| multipart/form-data | multer 中间件 | `@RequestParam("file") MultipartFile` |
| application/json | `req.body`（json 解析） | `@RequestBody` |

# 排查

- 后端收不到文件：检查前端是否用了 FormData、是否漏了 enctype
- 中文乱码：urlencoded 记得 `encodeURIComponent`，或统一用 JSON
- 413 报错：Nginx `client_max_body_size` 默认 1M，上传大文件需调大
