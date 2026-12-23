---
layout: post
title: SSD 颗粒类型
subtitle: SSD 闪存颗粒分类
date: 2022-04-21 16:33:27
categories: [dev]
description: SSD 闪存颗粒分类：SLC/MLC/TLC/QLC 擦写寿命与速度对比。
keywords: SSD,SLC,TLC,闪存
tags: [dev,ssd颗粒]
---
#1.技术上区分
SLC\MLC\TLC等颗粒，

SLC = Single-Level Cell，即1bit/cell，利用正、负两种电荷，一个浮动栅存储1个bit的信息，约10万次擦写寿命。速度快，寿命长，价格贵（约MLC 3倍以上的价格）。

MLC = Multi-Level Cell，即2bit/cell，利用不同电位的电荷，一个浮动栅存储2个bit的信息，约5000-10000次擦写寿命。速度一般，寿命一般，价格一般。
TLC = Trinary-Level Cell，即3bit/cell，利用不同电位的电荷，一个浮动栅存储3个bit的信息，约500-1000次擦写寿命。也有Flash厂家叫8LC，速度慢，寿命短，价格便宜。

而今年Micron又推出了QLC颗粒的企业级固态产品，是TLC的下一代产品，QLC = Quad-Level Cell，即4bit/cell，容量更大，寿命更短，速度更慢，价格更便宜。

2. 质量上区分
原厂颗粒、白片、黑片等颗粒

黑片、白片、原片，就是在这个过程中逐步产生的。原片就是原厂颗粒，Crucial的颗粒都是来自Micron的自家原厂颗粒，所以用户可以放心购买，Micron作为三大晶元生产巨头之一，品质是毋庸置疑的。一般市场