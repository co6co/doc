---
layout: post
title: 群晖引导
subtitle: ARPL 群晖引导
date: 2023-04-18 14:43:38
categories: [系统]
description: 群晖 ARPL 引导工具制作引导盘。
keywords: 群晖,ARPL,引导
tags: [系统,H群晖]
---
# 1. 引导
## 1.1 准备
- 引导工具 [ARPL](https://github.com/fbelavenuto/arpl/releases/tag/v1.1-beta2a)
	
	文件都是压缩包需要解压才能使用：
	arpl-1.1-beta2a.img.zip
	arpl-1.1-beta2a.vmdk-dyn.zip 
	arpl-1.1-beta2a.vmdk-flat.zip 
- U盘：8GB
- 写盘工具：[RUFUS](https://rufus.ie/downloads/) 【黑群晖引导文件提前写入U盘内引导物理机】


- 群晖系统
	- 根据引导工具设置 Choose a build Number **编译版本号**下载对应系统
	- 群晖官网【SYNOLOGY】下载系统
	- 群晖系统最小10G
	- NAS + DS918+
		比如：7.1.1-42962-1 【42962 就是buildNumber，-1：版本号后面还有数字为升级包】
		升级包只有几十兆 ，安装包有300M左右

## 1.2 引导
- vm 使用虚拟机现有虚拟磁盘引导[arpl.vmdk,使用不带 fat的vmdk 文件]引导
- 物理机 使用 RUFUS写入U盘引导


## 1.3 设置
进入引导后：
会得到进入 Http://192.168.x.x:7681 设置/安装

![群晖引导](imgs/群晖引导.png)
```
//早期的系统在网页方式编译出错，可是在系统中用下面命令设置完成后编译
# menu.sh
```
引导设置：
```
Choose the option [m]
+--------------------------------------+                                  
|m Choose a Model                      |               
|u Edit user config file Manually      |                               
|k Choose a keymap                     |               
|p Update menu                         |           
|e Exit                                |   
+--------------------------------------+

Choose the model
+--------------------------------------+
|DS1621+        v100-DT                |
|.......    ........                   |
|DS918+     apollolake                 |
|.......    ........                   |
+--------------------------------------+

Choose a build number
+--------------------------------------+
|42962                                 |
|42661                                 |
|42218                                 |
+--------------------------------------+

Build Number
+-------------------------------------------+
|Reconfiguring Synoinfo ,addons and Modules |
+-------------------------------------------+

Shoose a serial num 
+-------------------------------------------+
|随机生成序列号								|
|输入序列号									|
+-------------------------------------------+

Choose the opption
+--------------------------------------------+
|.          ..............                   |
|d Build the loader 回车/编译黑群晖的引导程序|
|.          ..............                   |
+--------------------------------------------+
```

Downloading DS918+-42962.pat [不知是个什么操作，为什么还需要下载，文件不是在安装的时候才需要]
+--------------------------------------------+
|Cleaning cache                              |
|Downloading DS918+-42962.pat                |
|##########################             70.1%|
+--------------------------------------------+

引导系统

# 2 . 安装 
Http://192.168.x.x:7681 点击安装，浏览选择下载的 系统 ：DSM_DS918+_42962.pat
黑群晖不用创建 Synology账号