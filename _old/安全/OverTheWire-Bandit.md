---
layout: post
title: Bandit 相关命令
subtitle: OverTheWire Bandit 命令
date: 2026-12-17 10:49:47
categories: [安全]
description: OverTheWire Bandit 关卡常用命令：find 查找文件。
keywords: OverTheWire,Bandit,linux
tags: [安全]
---
# 相关命令
## `find`

```
find . -type f -name "*.sh" # 查找普通文件，排除目录
find . -maxdepth 2 -iname "config.conf" # 深度+忽略大小写
find . -name "*.tmp" -type f -delete # 查找并删除
find . -name "*.log" -exec rm {} \; #同上
find / -type f -size +100M -exec du -h {} \; 2>/dev/null | sort -hr
find / -type f ! -perm -111 #查找完全不可执行的文件
find / -type f ! -executable  #查找当前用户不可执行的文件



locate filename  # 依赖数据库，找不到需执行 更新，sudo updatedb，【默认每天更新】
```

注意：
find 中的 -perm 参数 匹配文件权限
- -perm 100 -> 0 代表不用检查的位置，该语句 匹配 主属性可执行 即可，其他位置任意
- -perm 111 → 必须一模一样
- -perm -111 → 全部包含
- -perm /111 → 任意一个
- ! -perm -111 → 不可执行（权限角度）

## `grep`
```
grep -Rn "关键词" .  # 递归搜索文件 显示行号
grep -Rli "关键词" .  # 递归搜索文件 显示文件名 忽略大小写
grep -H pXa26 ./inhere/maybehere07/.file2
```

## du
```
```

## uniq
```
sort file.txt | uniq -c # 去重 uniq 只能去除相邻的重复，所以先排序
sort file.txt | uniq -d # 显示重复的行
sort file.txt | uniq -u #只显示“不重复的行”
uniq -s 3  file.txt#跳过前 N 个字符
uniq -w 5 file.txt #只比较前 5个字符
sort file.txt | uniq -i #忽略大小写
awk '{print $1}' access.log | sort | uniq -c | sort -nr | head #统计访问最多的 IP
sort log.txt | uniq > log_uniq.txt #日志去重
```

## strings
```
strings = 从“非文本文件”里把“人类可读的字符串”抠出来
strings -n 6 file #只显示 ≥6 个字符的字符串
strings -a file #扫描整个文件（不跳过 section）
strings -t x file #显示偏移量（调试常用） t d：十进制   -t x：十六进制（最常用）  -t o：八进制
#指定编码（排查中文/宽字符）
strings -e l file   # 16-bit little-endian
strings -e b file   # 16-bit big-endian
-p 十六进制
-b 二进制
-c 8 每行8字节默认
-l 64 只看前64字节
-s 0x100 从0x100 开始
```

## base64
```
base64 -i # 忽略错误
base64 < file.bin
base64 file.bin #二进制 → 文本 
base64 -d file.b64 > file.bin #文本 → 二进制
echo "SGVsbG8K" | base64 -d #解码
echo -n "hello" | base64 #编码
base64 -w 0 file.bin #不换行
```

## tr
```
# 字符串替换
echo "abc" | tr a-z A-Z # 输出 ABC
echo "a1b2c3" | tr -d 0-9 # 删除
echo "aaabbccc" | tr -s a-z #压缩重复字符 abc
tr -d '\r' < win.txt > unix.txt #Windows 换行符 \r\n → Unix \n
```

## xxd
``` 
#xxd = 把文件变成“十六进制 + ASCII”的可读形式，还能反向还原
xxd -r -p  hex.txt > out.bin # 把十六进制[三栏中的第二栏]内容写入二进制文件 
echo "48656c6c6f20524f543133210a" | xxd -r -p > out.bin # -p 十六进制格式
xxd -r full_dump.txt > out.bin # 能会吃三栏格式
```

## file
```
file out.bin # 查看文件格式
file out.bin |head -3 # 如果未知文件，查看魔术字，再去查相关内容
```

## gzip,bzip,tar
``` 
gzip -d 文件.gz          # 生成没有gz的文件
gzip -dc 文件 >文件名     # 没有gz的文件需要指定输出
bzip2 #解压bzip格式 用法同上

tar tf 文件.tar            # 列出包内所有条目
tar tzf 文件.tar.gz       # gzip 的
tar tjf 文件.tar.bz2      # bzip2 的
 
tar xf 文件.tar.bz2  -C 目录文件夹     #解压到目录 目录必须存在
```

## umask
```
实际权限 = 最大权限 & (~umask)
umask           # 数字形式，如 0022
umask -S        # 符号形式，如 u=rwx,g=rx,o=rx
多用户服务器：设 umask 0077，让新建文件默认只有自己能读写，避免敏感信息泄露。
团队协作目录：设 umask 0002，配合 setgid 让同组人都能读写新文件
```

## openssl
```
openssl s_client -connect localhost:3001 -showcerts # 查看证书
echo | openssl s_client -connect example.com:443 2>/dev/null | \
  openssl x509 > cert.pem # 下载证书

#看到 DONE、RENEGOTIATING、KEYUPDATE 并且连接断掉，就是因为你的输入行首撞上了 s_client 的交互命令字母（比如密码/内容首字母是大写 R、Q、K）
openssl s_client -quiet -connect localhost:31790  #避免交互式解析
openssl s_client -connect localhost:31790 < password.txt #使用文件方案

```

## nc
```
ss -tlnp | grep -E '31[0-9]{3}|32000'  # 查看禁停端口
echo "test" | nc localhost 31046 # 测试
ncat, socat, openssl, s_client

```

## ssh
```
ssh -i bandit17.key -p 2220 bandit17@bandit.labs.overthewire.org
#-t 分配终端，有的ssh 客户的 -t有其他定义
ssh -t -p 2220 bandit18@bandit.labs.overthewire.org /bin/sh # 启动/bin/sh 而不是bash,sh 不读 .bashrc
``` 

## 分屏
### tmux
``` 
配置文件：~/.tmux.conf
tmux new -s abc
ctrl +b  后再按 % 水平分 " 竖分
exit / Ctrl+d / Ctrl+b x 关掉当前这一格
Ctrl+b   然后   &   退出分屏
Ctrl+b   然后   :   命令模式 kill-session

Ctrl+b   然后   d    暂时离开分屏
tmux attach -t abc # 回到分屏
```

### screenrc

```
配置文件：~/.screenrc
screen -S work #创建屏幕 该命令比 tmux 还老
screen -ls #查看会话
screen -r work              # 按名字恢复
screen -r 12345             # 按 PID 恢复
screen -D -r work			# 被其他终端使用，强制抢过来
screen -d -r work           # -d 先 detach 别处，-r 再连
screen -X -S work quit      #杀
屏幕操作：
Ctrl+a  
c  create
n  next
p  previous
0~9 跳到N
"  列出所有
A  重命名当前窗口
k  kill关闭当前窗口
w  在状态栏显示窗口列表
分屏操作：
S  上下 split
\| 左右
tab 分屏间焦点切换
X 关闭当前分屏区域
Q  只保留当前区域（关闭其他区域）
```

## stat
```
stat  --format "%U" xxxFile  # 查看文件所有者
```
注意:
- `-rwsr-x---` 文件权

## timeout
```
timeout -s 9 60 ./xxx.sh     # 立即执行 xxx.sh 超过60s  kill -9
```

## seq
```
seq -w 0 10 # -w 补齐两位 包含0 和10
# 为什么不在awk 中调用 seq 主要 awk执行中又调用另外的进程来做事很不友好，自己就支持 awk 'BEGIN{for (i=0;i<=10;i++) printf "xxx %02d\n",i}'

```

## windows
```
win 私钥太开放
icacls leanKey26.key /inheritance:r
icacls leanKey26.key /grant:r "%USERNAME%:R"
```

# level 0. bandit0/bandit0
ssh bandit0@bandit.labs.overthewire.org 2220
https://overthewire.org/wargames/bandit/bandit0.html

  
 
获取1关的密码：
```
reademe >> bandit1/ 6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR
```
# level 1.  需要读取 `-` 为文件名的内容
```
cat -A ~/-
PK8fYLZg2hnHSz83plBL1iEPKdD3QToB
 
 
 
cat - #执行后会阻塞等待你从键盘输入，每行输入后回车，Ctrl+D 结束输入并回显。等价于 cat（不带参数时默认就是读 stdin）
cat -- -filename

```
# level 2. 读取 `--spaces`开头的文件
```
cat -- --spaces\ in\ this\ filename-- 
7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME
```

# level 3. 读取 以`.`开头的文件
```
 cat ...Hiding-From-You 
xzTXq1rDJQVVAzdv5cHq1TQytTWufAMq
```

# level 4. 有很几个 `-` 开头的文件
find: 不带单位默认按 512 字节块计
M = MiB（1024×1024 字节，即 1048576）
k = KiB
G = GiB
c = 字节（bytes，精确但数字大）
```
find . -name '-f*' -size -512c -exec echo "==={}===" \; -exec cat {} \;
==./-file07===
6C7h9GD8M6ai5nr7wo1RonrzFjj9yIrG
===./-file03===
```
# level 5. 在很多文件中查找 文件大小-不可执行
```

# -111 = --x--x--x    rwx=421 =7
find . -type f -size 1033c ! -perm -111 ! -executable -exec echo "+++{}+++" \; -exec cat {} \;
+++./inhere/maybehere07/.file2+++
pXa26xhMWaC2SvDotA4r9EgZkulOeSBW

```

# level 6. 在所有文件中查询 指定用户及用户组
```
find / -type f -user bandit7 -group bandit6 -size 33c -exec ls -al {} \; -exec cat {} \; 2>/dev/null 
-rw-r----- 1 bandit7 bandit6 33 Oct 25 13:37 /var/lib/dpkg/info/bandit7.password
Bmnnvf82KzQlfxgAI2d1zYbr1u9pr3E3
```

# level 7. 查找文件内容
出现很多命令：
man, grep, sort, uniq, strings, base64, tr, tar, gzip, bzip2, xxd 

```
grep -Hi millionth data.txt 
data.txt:millionth	VR1ljMayciFxbnUokuQmJFw6QC9VKtub
```

# level 8. 查找不重复
```
sort data.txt | uniq -u
EjmOSvuAu7sGAHqHVcBDPirRe9T03kxl
```

# level 9. 二进制中查找
```
strings -a  data.txt |grep ==
========== the
==T]
========== password
========== is
========== B0s2khmbT9u0geKuOoVGW3JZKhndE3BG

```
# level 10.base 64
```
base64 -d data.txt 
The password is pYfOY6HwUsDj5rL9UvyhU7MCmv8vN5Ro
```

# level 11. 字符串旋转
```
cat data.txt 
Gur cnffjbeq vf TEBbmJCB8DlA0zTewHxVQ0JPLxMvDkeA
>旋转13
bandit11@bandit:~$ cat data.txt | tr 'a-zA-Z' 'n-za-mN-ZA-M'
The password is GROozWPO8QyN0mGrjUkID0WCYkZiQxrN

```

# level 12. 二进制文本，压缩文件
都不记得解压了多少次了
```
xxd -r data >/tmp/out2
file out2 
out2: gzip compressed data, was "data2.bin", last modified: Sun Oct 25 13:37:03 2026, max compression, from Unix, original size modulo 2^3
gzip -dc out2.txt >out2.t
file out2.t
out2.t: bzip2 compressed data, block size = 900k
bzip2 -dc out2.txt >out3
...
tar -xvf out.tmp -c dir
file out
out: ASCII text 
data5.bin > data6.bin >
cat data8.1 
The password is qQYQiHOBPR8zR61qxYqX45quvihF2uzk  
```

# level 13. 密码存储下级别用户才权限访问的文件中，但可得到私钥
密码存储在/etc/bandit_pass/bandit14中
帮助是该测试的状态地址：https://status.overthewire.org/ 
拷贝私钥
用私钥登录
查看密码：
aaWecNkG4FhxJQxz07uiwzVP6bJiYS65

# level 14. 用NC提交密码
nc localhost 30000 <<'EOF'
aaWecNkG4FhxJQxz07uiwzVP6bJiYS65
EOF
Correct!
pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7
 
# level 15. 使用证书与tcp端口通讯
```
openssl s_client -connect localhost:3001
....
read R BLOCK
pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7 #提交本节密码
Correct!
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
```

# level 16. 提交密码到31000-32000 中的一个，需要区分那些用了SSL
```
nmap -sT localhost -p 31000-32000
Starting Nmap 7.98 ( https://nmap.org ) at 2026-12-16 06:13 +0000
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00017s latency).
Other addresses for localhost (not scanned): ::1
Not shown: 996 closed tcp ports (conn-refused)
PORT      STATE SERVICE
31046/tcp open  unknown 
31518/tcp open  unknown ssl
31691/tcp open  unknown
31790/tcp open  unknown ssl
31960/tcp open  unknown

Nmap done: 1 IP address (1 host up) scanned in 0.06 seconds


nmap --script ssl-enum-ciphers -p 31000-32000

nc localhost 31046 <<'EOF'
> kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
> EOF
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V

openssl s_client -quiet -connect localhost:31790
Connecting to 127.0.0.1
Can't use SSL_get_servername
depth=0 CN=SnakeOil
verify error:num=18:self-signed certificate
verify return:1
depth=0 CN=SnakeOil
verify return:1
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
Correct!
该请求还返回出私钥信息，因github无法提交加密，如果你通过到这里相信很容易得到该内容的
LS0tLS1CRUdJTiBPUEVOU1NIIFBSSVZBVEUgS0VZLS0tLS0KYjNCbGJuTnphQzFyWlhrdGRqRUFBQUFBQkc1dmJtVUFBQUFFYm05dVpRQUFBQUFBQUFBQkFBQUJsd0FBQUFkemMyZ3RjbgpOaEFBQUFBd0VBQVFBQUFZRUF2ZFNhdzhqMUZRMkRqdGJRUEdpRVZ0cUVHNWt0M2c3MXVEbGl4ZzQydlJOMk12V1JWbkdRCnQ0azlUOXREV2Fpc25uKzZJNFJDa2hFencyMzFXQTZLVmMwU2QwKzYvNkNwMUVncDRvNGwreGY1Z1BObzdBMk9xanFONjcKSGh5Nkk3MUdCanlVQm5wNnZFdGtJM1dabVp0dXhwQ01QeUhTeTdtNTZsaXBKRmRkS0VPVUNYMjFoTldXeTJTQVpRRkJ1YgozTTFocmNhcjVjQTRwQ0ZKMkFtalNzT1A0eVJiZEVSaDN2WlRHTmpLZTJ4K3plNGpmMi9ZL3VOZG1peGRhQU11RDh0bzRZCmY3SnlsWEwvK29oemFzT1lNMGlORnZyOGdrT09jMTF4dVROZGJHTm11MUZmM1ZwMXF0Sk5CNjAwRVdyQnQ5SDR4bDcvV1gKd0VRMC8zRWJwalV4R20zWnlVVTVGbUQ0Q0doMWw5dzRGcU1EK1JUOVQzQVZ1elg4Tk0xRmlJQWtRTWUwYjM0cUY3aVRqZApUYysyVmU3WXdhYWttNzlKWUZud2lyWWQ5UU9SeG1qcVVPK0g2WW45eExGbXBSa0ZqdlZmM05mdmVrUnRWNUZtN2xlOXdyCmlwWGxqWjFoa0hmSDZlY2hNM3BJTmlKSkhpWkFnQi9DRFBWUmRMaHRBQUFGaVBIT05Vanh6alZJQUFBQUIzTnphQzF5YzIKRUFBQUdCQUwzVW1zUEk5UlVOZzQ3VzBEeG9oRmJhaEJ1WkxkNE85Ymc1WXNZT05yMFRkakwxa1ZaeGtMZUpQVS9iUTFtbwpySjUvdWlPRVFwSVJNOE50OVZnT2lsWE5FbmRQdXYrZ3FkUklLZUtPSmZzWCtZRHphT3dOanFvNmpldXg0Y3VpTzlSZ1k4CmxBWjZlcnhMWkNOMW1abWJic2FRakQ4aDBzdTV1ZXBZcVNSWFhTaERsQWw5dFlUVmxzdGtnR1VCUWJtOXpOWWEzR3ErWEEKT0tRaFNkZ0pvMHJEaitNa1czUkVZZDcyVXhqWXludHNmczN1STM5djJQN2pYWm9zWFdnRExnL0xhT0dIK3ljcFZ5Ly9xSQpjMnJEbUROSWpSYjYvSUpEam5OZGNia3pYV3hqWnJ0Ulg5MWFkYXJTVFFldE5CRnF3YmZSK01aZS8xbDhCRU5QOXhHNlkxCk1ScHQyY2xGT1JaZytBaG9kWmZjT0JhakEva1UvVTl3RmJzMS9EVE5SWWlBSkVESHRHOStLaGU0azQzVTNQdGxYdTJNR20KcEp1L1NXQlo4SXEySGZVRGtjWm82bER2aCttSi9jU3hacVVaQlk3MVg5elg3M3BFYlZlUlp1NVh2Y0s0cVY1WTJkWVpCMwp4K25uSVRONlNEWWlTUjRtUUlBZndnejFVWFM0YlFBQUFBTUJBQUVBQUFHQUNNeTROK2N5NVR6eElrZjI4elh0SEpHWW1pCmJwcDJlT0lISVlrQkhNbThzeEtYK1VzeXNraUQyR2FCTkQ5ZjRKc25jOVM3UXYyZEdPVXJyZ0txclI0dFJVek04WFhnNDIKa1M2Zk1tOWdkMWxQS1prZS9nSks0TDFDSXZEbUJLaUttWGUyYUhmaDFqWHlNbml6VkNYNHFEQWhWbFN1L29jNlV5WnhpaApEcHcySjAycXFSMzRzaVdzamRVazFvbk9ZQ3ZhT1BxWnlTRDE1dndid0JUbEIwRDEwdGFGd2hHU3lxVk1tYVpJWjRMR3lGCkhFcXp2bzZTd280TG9yLzN2SUNaSjVZTHVVVmEyR0VFeDVJcjFOcC9mYjNDK3pLZTM3K0hQZjVsaERwczJPV1hOZjFEL04KS2hQdDlRYmhBTm9BVE9SQis2NG5OdzY2LzUxNXZzbGhCN0pNbjRZeS9tSmpKZTB1UjhjQzRubnFYR0JPeTZsSUZ6Yk5RTgpEYXN0VWlkYU1hcXBzd1M0OVI1L1VxMllZT2piVStZQ2JCSno4cWF6OGVVTWhsTXNPSTZiMlhHd3RyNHJQOWZFTldycXhzCnozYll2dzJJNHQ4Ry9PZ1pFU1p2bitEQ1RBdWMvKy9OdEllTERUZUpKc1VnZ2tVNVhtNFhkbXoxeTBTd1JxVFJwSkFBQUEKd1FDaUUvMzFLWkNVUUpmd2RaMUxsNmlYWjlBTnJlZGErK09sQ2tWUVRHbWZqblBBd3BjMmlvL24wSWtqRTVSY2g5YkhrUgpuL1BubTIyOHgyVGFXY3EwRnN5UDlWblpRSXczTFlQWnh4b3V2VjRPREZlVGhpNmRKaWo5WDdXbnl2TlZhZVFhbTVNcXpkCjZlSTRMOWY2cDQzSml2dlJMYzdJckVETWpTWE1jbmxVYnZFRmEvMTQzZnBIWmVyOXErOXFBUlVTTElvZHI4RDZ6ZGUzbDAKcjg4RTBaMFlaclduMUJ6alBacjJ6KzNHUFRjZllQTStwTFBUM09nQWpkN2dWcjdwRUFBQURCQU4ycXNqaDZyZmdLSGlvdQpuK3BmMVRVSVhMenBuWStpY3dZY290dmZoandlRjFLd293enFuTmpHMG9sSnFjNUI2TzJnOEZiZUluM2Exdi84OTZZbmIzCldYWFlzMWNDWEd5eVd4a3c1bldhU1dTOEdNVkVwaklndlc0NmhucldtRFZFUHVXODR3c2daMXlHbkwwSW5IcTNTbUdNVmUKN0ZMVm9PMkxEMzkzUlcvMlJjTVo4bVgvU1dHTHN0OUl1bnp4b0VIR3hKT2JLV3Y2QzJJZ1FqOHpIRHB1RS82VHdkRGVGUwozS1dNK0p5Z2duQitFRXNzVzdUdStOMkgrM21nTE5id0FBQU1FQTJ6dVJlTzN4M0xpb1gyVTVPMlptYXdLZWFqREtBVVdoCk9tZmJEM2FiOHBzdVZjbGx5ZExXUWZtSm1KN3hYeUFFdG1PMmtJZzZheDZBRWQ0UExBZ0RDNTA0ditibUxQamR2U3dxR2sKLy92T054d0RZK1V5M20zb1grTUhLMktScTVaZDNZSmQ5UHg2QUY1aU1ieWlRWUE2OW5zQnVtcXQwNEloZThDRllIYTl1RwpLTEUxUW9idVg1V3g2Y1dhT3NjMWo2MXZwYVlERXdNVVQ4TGVNRnFLak4xckYxTE1pTkVOQlFodGQraWtKbVlZd0IwMS81ClBmb3MvMkMrcmJOdUhqQUFBQURuSjFaSGxBYkc5allXeG9iM04wQVFJREJBPT0KLS0tLS1FTkQgT1BFTlNTSCBQUklWQVRFIEtFWS0tLS0t


```

# level 17. 比较两个文件
```
diff passwords.old passwords.new 
42c42
< pmTDnZLl0kLXTAU71zRbREj4tnzETcSP
---
> OQxXZjELndr90zuhOTDYBEomI0SZITXI

NOTE: if you have solved this level and see ‘Byebye!’ when trying to log into bandit18, this is related to the next level, bandit19
```
# level 18. 不进行交互获取密码
```
ssh -t -p 2220 bandit18@bandit.labs.overthewire.org /bin/sh # 启动/bin/sh 而不是bash,sh 不读 .bashrc
cat .bashrc
...
...
echo 'Byebye !'
exit 0

ssh -p 2220 bandit18@bandit.labs.overthewire.org  "cat ~/readme"
KpsOfPkcP7i1FlIExk2QEjyt6dw8dxZI

```

# level 19 一个提权的小工具
```
./bandit20-do cat /etc/bandit_pass/bandit20
4pIjcunZ0fK2vmp3IwfG8Vf7VhxD6pOA
```

# level 20 tcp 服务的与客户端
还可以使用 tmux 或 screen 来处理
```
echo "4pIjcunZ0fK2vmp3IwfG8Vf7VhxD6pOA" | nc -l -p 4444&
[1] 289

bandit20@bandit:~$ ./suconnect 4444
Read: 4pIjcunZ0fK2vmp3IwfG8Vf7VhxD6pOA
Password matches, sending next password
bW9kBv5WC3P4yoDyf12LSdGuNz5ka6hY

```

# level 21. cron 查看配置
 文件夹 /etc/cron.d/ 有很多个
 但关联的cronjob_bandit22
```
cat /etc/cron.d/cronjob_bandit22
@reboot bandit22 /usr/bin/cronjob_bandit22.sh &> /dev/null
* * * * * bandit22 /usr/bin/cronjob_bandit22.sh &> /dev/null
cat /usr/bin/cronjob_bandit22.sh
#!/bin/bash
chmod 644 /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv

cat /tmp/t7O6lds9S0RqQh9aMcz6ShpAoZKF7fgv
RYVux2rHEm9tiXHmLFzuR7Vhx6AZQMEz
```

# level 22. 与21 一样
密码文件做了处理用了md5来做文件名
```
# 
cat /etc/cron.d/cronjob_bandit23 
@reboot bandit23 /usr/bin/cronjob_bandit23.sh  &> /dev/null
* * * * * bandit23 /usr/bin/cronjob_bandit23.sh  &> /dev/null

cat /usr/bin/cronjob_bandit23.sh
#!/bin/bash

myname=$(whoami)
mytarget=$(echo I am user $myname | md5sum | cut -d ' ' -f 1)

echo "Copying passwordfile /etc/bandit_pass/$myname to /tmp/$mytarget"

cat /etc/bandit_pass/$myname > /tmp/$mytarget

echo I am user bandit23 | md5sum | cut -d ' ' -f 1
cat /tmp/8ca319486bfbbc3663ea0fbe81326349
gKXDTAXnIz3OBxiPjRZ2uqutUlPZrBsw
```

# level 23. 查看.sh 脚本
```
cat /usr/bin/cronjob_bandit24.sh
#!/bin/bash

shopt -s nullglob

myname=$(whoami)

cd /var/spool/"$myname"/foo || exit 
echo "Executing and deleting all scripts in /var/spool/$myname/foo:"
for i in * .*;
do
    if [ "$i" != "." ] && [ "$i" != ".." ];
    then
        echo "Handling $i"
        owner="$(stat --format "%U" "./$i")"
        if [ "${owner}" = "bandit23" ] && [ -f "$i" ]; then
            timeout -s 9 60 "./$i"
        fi
        rm -rf "./$i"
    fi

# 写自己的脚本
#!/bin/bash

cat /etc/bandit_pass/bandit24 > /tmp/23_24.txt
chmod 766 /tmp/23_24.txt

# 拷贝到 /var/spool/bandit24/foo
cat /tmp/23_24.txt
hVQMk3lJNsmQ7VF3ubyrNNBom7BOgVXv

```

# level 24. 爆破
```
awk 'BEGIN{for (i=0;i<=9999;i++) printf "hVQMk3lJNsmQ7VF3ubyrNNBom7BOgVXv %04d\n",i}' | nc -q 1 localhost 30002 |grep -v -i wrong
I am the pincode checker for user bandit25. Please enter the password for user bandit24 and the secret pincode on a single line, separated by a space.
Correct!
The password of user bandit25 is SoHfqMOEqIX2IYKVciZxvgpR9a2Djx4P

```

# level 25.收集26的相关信息
```
grep bandit26 /etc/passwd
bandit26:x:11026:11026:bandit level 26:/home/bandit26:/usr/bin/showtext
bandit25@bandit:~$ cat /usr/bin/showtext
#!/bin/sh

export TERM=linux

exec more ~/text.txt
exit 0

获得26 的登录私钥
```

# level 26. 使用密钥登录 矮窗口
```
3. 把终端调矮(几行) → ssh bandit26@localhost
4. more 卡在 --More-- 交互界面
5. 按 v 进 vi
6. vi 命令模式: :set shell=/bin/bash  →  :shell   (或 :!/bin/bash)
7. 拿到 bash → cat /etc/bandit_pass/bandit26
bandit26@bandit:~$ cat /etc/bandit_pass/bandit26
jHdv2ELQhT22BkprMNDjybZDAkw1zeBJ

./bandit27-do cat /etc/bandit_pass/bandit27
STJLJBRRphMxKB392CT4iOr5CbzPU9ER
```

# level 27. git 
```
ssh://bandit27-git@bandit.labs.overthewire.org:2220/home/bandit27-git/repo
The password to the next level is: y8Yd2ssKcpHpud7UvOSOxwamRMzIGIeQ
```

# level 28. git 历史记录
```
git clone ssh://bandit28-git@bandit.labs.overthewire.org:2220/home/bandit28-git/repo
....
- password: Em7eGtqaMySwNFjCpwzzHhLhospOcdt0
```

# level 29. git 带分支历史
```
git clone ssh://bandit29-git@bandit.labs.overthewire.org:2220/home/bandit29-git/repo
....
- username: bandit30
- password: jq9Dfg2rXsfYsWMgFuKlXhphjdH7USgX
```

# level 30. git tag blob
```
git show secret
82NkymblpGBYmIXG6ZQ8YldBYstHpfUf
```

# level 31. git push info
习惯看红色信息了，白色信息，就不注意，去网上搜索后，才自己，我又不是要提交代码！
```
.....
remote: .oOo.oOo.oOo.oOo.oOo.oOo.oOo.oOo.oOo.oOo.
remote:
remote: Well done! Here is the password for the next level:
remote: pWuj5jBQ6IgV0NXwiH6g1pXRF8S1YvbT
remote:
To ssh://bandit.labs.overthewire.org:2220/home/bandit31-git/repo
 ! [remote rejected] master -> master (pre-receive hook declined)
error: failed to push some refs to 'ssh://bandit31-git@bandit.labs.overthewire.org:2220/home/bandit31-git/repo'
```

# level 32.  大写逃脱

```
>>$0 #$0 展开为当前 shell 程序自身的名字/路径
$ cat /etc/bandit_pass/bandit33
u4P2CyPOwPGLe94RdD9Uo2FxFwvnFswM
```
