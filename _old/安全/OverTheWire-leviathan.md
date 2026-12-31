---
layout: post
title:  "OverTheWire Leviathan关卡"
subtitle: BanditLeviathan关卡
date: 2026-12-31 16:49:47
categories: [安全]
description: OverTheWire BanditLeviathan关卡
keywords: OverTheWire,Leviathan,linux
tags: [安全]
---


# 0. 基本
```
Username: leviathan0
Password: leviathan0
leviathan.labs.overthewire.org 2223
```
各级别的数据可以在主目录中找到
查看`/etc/leviathan_pass`获取各种级别的密码

## Dynamic Program analysis 动态分析
 
动态程序分析工具：ltrace, strace
动态和静态分析根据：gdb, gef, pwndbg, radare2
 
## Static Program anlysis
 
strings、hexdump、objdump、ghidra
## Assembly language 
objdump


# 0. 信息
```
从文档中查询到：
the password for leviathan1 is PiXaSWQqHq"
```

# 1. 动态程序分析
```
# 不要写成 ltrach check  # 它会到 $PATH 去找 名字为 check 的文件[当前目录不在$PATH中]
ltrace ./check
....
strcmp("12\n", "sex")                                                                                                       = -1
....
重新运行：(不要在分析程序里面执行，执行后得到的权限 依然是 leviathan1的 )
./check 
password: sex
$ whoami
$ leviathan2
# 获取得到密码：
$ cat /etc/leviathan_pass/leviathan2
$ ERJ9jTYWXE
 

```

# 2. 动态分析 strace
```
strace ~/printfile 4 # 4 -> /etc/leviathan_pass/leviathan3
munmap(0xf7fae000, 52371)               = 0
access("4", R_OK)                       = -1 EACCES (Permission denied)
statx(1, "", AT_STATX_SYNC_AS_STAT|AT_NO_AUTOMOUNT|AT_EMPTY_PATH, STATX_BASIC_STATS, {stx_mask=STATX_BASIC_STATS|STATX_MNT_ID, stx_attributes=0, stx_mode=S_IFCHR|0620, stx_size=0, ...}) = 0
brk(NULL)                               = 0x804d000
brk(0x806e000)                          = 0x806e000
brk(0x806f000)                          = 0x806f000
write(1, "You cant have that file...\n", 27You cant have that file...
) = 27
exit_group(1)                           = ?



注意：access("4", R_OK)                       = -1 EACCES (Permission denied)
access 检查的就是 4 这个符号链接指向的 leviathan3 文件，按 real uid 检查 → 直接 EACCES

空格技巧===>"一个文件名里带空格"
构造一个整体存在、leviathan2 可读的文件名 `"3 4"`（中间有空格），同时让 4 是指向密码的软链接
touch "3 4"    # 创建一个空文件
~/printfile "3 4" #读出文件
123
PiEpxxknZH


 
```

```
#include <unistd.h>
int access(const char *pathname, int mode);
```
- 自 POSIX 标准，是操作系统（内核）提供给程序的一个系统调用（syscall）
- 检查调用进程是否能按 mode 访问某个路径
  * R_OK 检查读权限
  * W_OK 检查写权限
  * X_OK 检查执行权限
  * F_OK 只检查文件是否存在
  
可以位或组合，如 `R_OK | W_OK`
`access()` 判断权限时用的是进程的 真实`UID（real uid）`，而不是有效` UID（euid）`

`#define EACCES  13    /* Permission denied */`
- ` <errno.h>` 里定义的一个宏常量，代表"权限被拒绝"这个错误编号
- 

# 3 ltrace
```
strcmp("h0no33", "kakaka")                                                                                                  = -1
printf("Enter the password> ")                                                                                              = 20
fgets(Enter the password> 12
"12\n", 256, 0xf7fa35a0)                                                                                              = 0xffffd27c
strcmp("12\n", "snlprintf\n")                                                                                               = -1   # 重要内容
puts("bzzzzzzzzap. WRONG"bzzzzzzzzap. WRONG


cat /etc/leviathan_pass/leviathan4
XIyBbRwAPt
```

# 4. 二进制串 转文本
```
S="01000010 01110101 01100010 00111001 01100111 01011010 00110011 01000010 01000111 01010101 00001010"
# 第一步：用 python 把 0/1 串还原成真正的字节，存成文件
python3 -c "import sys; s='$S'; sys.stdout.buffer.write(bytes(int(b,2) for b in s.split()))" > bin.dat

leviathan4@leviathan:/tmp/tmp.swSmnbdBKz$ cat bin.dat 
Bub9gZ3BGU
leviathan4@leviathan:/tmp/tmp.swSmnbdBKz$ xxd bin.dat 
00000000: 4275 6239 675a 3342 4755 0a              Bub9gZ3BGU.

```
# 5. 读日志
注意习惯性思维 * 不要认为 file.log 这类文件就是用来输入内容的，它也可能是被都的对象*
```
strace ~/leviathan5
openat(AT_FDCWD, "/tmp/file.log", O_RDONLY) = 3

ln -s /etc/leviathan_pass/leviathan6 file.log
~/leviathan5
JRGj9iWNOb 
```

# 6.  
 
## 方案1：
爆破 0000 - 9999 应该很快
```
# 开8个线程上
seq -w 0000 9999 | xargs -P 8 -I{} sh -c '
  out=$(~/leviathan6 {} 2>&1)
  echo "$out" | grep -q Wrong || echo "FOUND: {}"
'


FOUND: 7123

```

## 方案2: 静态编译
```
leviathan6@leviathan:~$ objdump -d ./leviathan6 | grep -A 40 '<main>:' | grep -i 'cmp\|mov.*0x1'
 80491da:	c7 45 f4 d3 1b 00 00 	movl   $0x1bd3,-0xc(%ebp)
 80491e1:	83 38 02             	cmpl   $0x2,(%eax)
 804921a:	39 45 f4             	cmp    %eax,-0xc(%ebp)
leviathan6@leviathan:~$ echo 0x1bd3 |xxd -r 
leviathan6@leviathan:~$ echo 0x1bd3 
0x1bd3
leviathan6@leviathan:~$ python3 -c 'print(0x1bd3)'
7123

```

## 方案3 汇编调试
```
gdb -q ~/leviathan6
(gdb) disas main
Dump of assembler code for function main:
   0x080491c6 <+0>:	lea    0x4(%esp),%ecx
   0x080491ca <+4>:	and    $0xfffffff0,%esp
   0x080491cd <+7>:	push   -0x4(%ecx)
...
   0x0804921a <+84>:	cmp    %eax,-0xc(%ebp)
   0x0804921d <+87>:	jne    0x804924a <main+132>
   0x0804921f <+89>:	call   0x8049050 <geteuid@plt>
   0x08049224 <+94>:	mov    %eax,%ebx
   0x08049226 <+96>:	call   0x8049050 <geteuid@plt>
   0x0804922b <+101>:	sub    $0x8,%esp
   0x0804922e <+104>:	push   %ebx
   0x0804922f <+105>:	push   %eax
   0x08049230 <+106>:	call   0x8049090 <setreuid@plt>
   0x08049235 <+111>:	add    $0x10,%esp
   0x08049238 <+114>:	sub    $0xc,%esp
   0x0804923b <+117>:	push   $0x804a022
   0x08049240 <+122>:	call   0x8049070 <system@plt>
--Type <RET> for more, q to quit, c to continue without paging--c
   0x08049245 <+127>:	add    $0x10,%esp
   0x08049248 <+130>:	jmp    0x804925a <main+148>
   0x0804924a <+132>:	sub    $0xc,%esp
   0x0804924d <+135>:	push   $0x804a02a
   0x08049252 <+140>:	call   0x8049060 <puts@plt>
   0x08049257 <+145>:	add    $0x10,%esp
   0x0804925a <+148>:	mov    $0x0,%eax
   0x0804925f <+153>:	lea    -0x8(%ebp),%esp
   0x08049262 <+156>:	pop    %ecx
   0x08049263 <+157>:	pop    %ebx
   0x08049264 <+158>:	pop    %ebp
   0x08049265 <+159>:	lea    -0x4(%ecx),%esp
   0x08049268 <+162>:	ret
End of assembler dump.
(gdb) b *0x0804921a
Breakpoint 1 at 0x804921a
(gdb) run 1234
Starting program: /home/leviathan6/leviathan6 1234
Download failed: Cannot allocate memory.  Continuing without separate debug info for /lib/ld-linux.so.2.
Download failed: Cannot allocate memory.  Continuing without separate debug info for system-supplied DSO at 0xf7fc3000.
Download failed: Cannot allocate memory.  Continuing without separate debug info for /usr/lib32/libc.so.6.
[Thread debugging using libthread_db enabled]
Using host libthread_db library "/usr/lib/x86_64-linux-gnu/libthread_db.so.1".

Breakpoint 1, 0x0804921a in main ()
(gdb) x/d $ebp-0xc   # 	x -->examine，查看内存 , /d 以十进制（signed decimal）显示 ; ebp 寄存器值 减 0xc(12)
0xffffd38c:	7123

(gdb)  i r eax # 看看自己的输入
eax            0x4d2               1234




最后
leviathan6@leviathan:~$ ./leviathan6 7123
$ cat /etc/leviathan_pass/leviathan7
3zrlkaPTfH 
```

# 7. 完成
```
-r--r-----   1 leviathan7 leviathan7  178 Oct 25 13:39 CONGRATULATIONS
leviathan7@leviathan:~$ cat CONGRATULATIONS 
Well Done, you seem to have used a *nix system before, now try something more serious.
(Please don't post writeups, solutions or spoilers about the games on the web. Thank you!)
```
