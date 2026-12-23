---
layout: post
title: XHR 属性事件
subtitle: XMLHTTPRequest 大全
date: 2022-12-05 11:42:12
categories: [js]
description: XMLHTTPRequest 属性、方法、事件大全与 Blob/File/ArrayBuffer 详解。
keywords: XHR,AJAX,JavaScript
tags: [js,有用的URL]
---

# XMLHTTPRequest 属性、方法、事件大全

- [segmentfault 汇总](https://segmentfault.com/a/1190000019891237)
- [zhangxinxu：Blob/File/ArrayBuffer 详解](https://www.zhangxinxu.com/wordpress/2013/10/understand-domstring-document-formdata-blob-file-arraybuffer/)

# 常用属性速记

| 属性 | 说明 |
|------|------|
| `readyState` | 0  UNSENT → 1 OPENED → 2 HEADERS_RECEIVED → 3 LOADING → 4 DONE |
| `status` / `statusText` | HTTP 状态码与文本（200 OK） |
| `responseType` | 空/text/document/json/blob/arraybuffer |
| `response` / `responseText` | 响应体（按 responseType 取对应类型） |
| `timeout` | 超时毫秒数，超时触发 ontimeout |
| `withCredentials` | 跨域是否携带 cookie |

# 事件速记

- `onreadystatechange`：状态变化（老式写法，判断 readyState === 4 && status === 200）
- `onload` / `onerror` / `ontimeout` / `onabort`：完成/失败/超时/取消

# 最小可用模板

```javascript
const xhr = new XMLHttpRequest();
xhr.open('GET', '/api/data', true);   // true 异步
xhr.timeout = 5000;
xhr.onload = () => console.log(xhr.response);
xhr.onerror = () => console.log('网络错误');
xhr.send();
```

新项目建议直接用 fetch / axios，XHR 仅在需要流式读取（upload.onprogress）或老浏览器兼容时使用。
